import Foundation

/// Mesmo formato de GET /api/widget/summary.
struct Summary: Codable {
    struct Water: Codable { var ml: Double; var goal: Double; var cup: Double }
    struct Habit: Codable, Identifiable { var id: String; var name: String; var done: Bool }
    struct Workout: Codable { var name: String; var exercises: Int; var done: Bool; var next: String? }
    struct Progress: Codable { var week: Int; var planned: Int; var habitsPct: Int }
    struct Next: Codable { var time: String; var name: String? }
    struct Nutrition: Codable { var kcal: Int; var kcalGoal: Int?; var protein: Int; var proteinGoal: Int?; var carbs: Int; var carbsGoal: Int?; var fat: Int; var fatGoal: Int?; var next: Next? }
    var date: String; var water: Water; var habits: [Habit]; var workout: Workout?; var progress: Progress; var nutrition: Nutrition
}

enum VyvaError: Error { case disconnected, denied, network }

/// Usa o código do aparelho, que só lê o resumo e marca água e hábitos.
enum Vyva {
    private static let box = UserDefaults(suiteName: "group.app.vyva.widgets") ?? .standard
    static var server: String? { box.string(forKey: "server") }
    private static var token: String? { box.string(forKey: "token") }

    static func connect(_ code: String) -> Bool {
        let p = code.trimmingCharacters(in: .whitespacesAndNewlines).split(separator: "#", maxSplits: 1).map(String.init)
        guard p.count == 2, p[0].hasPrefix("https://"), URL(string: p[0]) != nil, p[1].count >= 20 else { return false }
        disconnect()
        box.set(p[0].hasSuffix("/") ? String(p[0].dropLast()) : p[0], forKey: "server"); box.set(p[1], forKey: "token")
        return true
    }
    static func disconnect() { ["server", "token", "last"].forEach(box.removeObject) }
    static var cached: Summary? { box.data(forKey: "last").flatMap { try? JSONDecoder().decode(Summary.self, from: $0) } }
    static func link(_ route: String) -> URL? { server.flatMap { URL(string: "\($0)/#\(route)") } }

    @discardableResult
    static func call(_ path: String, body: [String: Any]? = nil) async throws -> Summary {
        guard let server, let token, let url = URL(string: "\(server)/api/widget/\(path)") else { throw VyvaError.disconnected }
        var r = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 8)
        r.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        if let body { r.httpMethod = "POST"; r.setValue("application/json", forHTTPHeaderField: "Content-Type"); r.httpBody = try JSONSerialization.data(withJSONObject: body) }
        let (data, res) = try await URLSession.shared.data(for: r)
        switch (res as? HTTPURLResponse)?.statusCode {
        case 200: let s = try JSONDecoder().decode(Summary.self, from: data); box.set(data, forKey: "last"); return s
        case 401: throw VyvaError.denied
        default: throw VyvaError.network
        }
    }
}
