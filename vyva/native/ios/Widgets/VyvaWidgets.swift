import AppIntents
import SwiftUI
import WidgetKit

private let pink = Color(red: 0.88, green: 0.09, blue: 0.44), lime = Color(red: 0.776, green: 1, blue: 0.24), coal = Color(red: 0.09, green: 0.08, blue: 0.1)

// MARK: ações (iOS 17 ou mais recente)
struct AddWater: AppIntent {
    static var title: LocalizedStringResource = "Adicionar água"
    @Parameter(title: "Volume em ml") var ml: Double
    init() { ml = 200 }
    init(ml: Double) { self.ml = ml }
    func perform() async throws -> some IntentResult { try await Vyva.call("water", body: ["ml": ml, "id": UUID().uuidString]); WidgetCenter.shared.reloadAllTimelines(); return .result() }
}
struct ToggleHabit: AppIntent {
    static var title: LocalizedStringResource = "Marcar hábito"
    static var isDiscoverable = false
    @Parameter(title: "Hábito") var habit: String
    @Parameter(title: "Feito") var done: Bool
    init() { habit = ""; done = true }
    init(habit: String, done: Bool) { self.habit = habit; self.done = done }
    func perform() async throws -> some IntentResult { try await Vyva.call("habit", body: ["id": habit, "done": done]); WidgetCenter.shared.reloadAllTimelines(); return .result() }
}

// MARK: dados
struct Entry: TimelineEntry { let date: Date; let data: Summary?; let warning: String? }
struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> Entry { Entry(date: .now, data: nil, warning: nil) }
    func getSnapshot(in context: Context, completion: @escaping (Entry) -> Void) { completion(Entry(date: .now, data: Vyva.cached, warning: nil)) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> Void) {
        Task {
            var e: Entry
            do { e = Entry(date: .now, data: try await Vyva.call("summary"), warning: nil) }
            catch VyvaError.disconnected, VyvaError.denied { e = Entry(date: .now, data: nil, warning: "Conecte no app VYVA Widgets") }
            catch {
                let f = DateFormatter(); f.calendar = Calendar(identifier: .gregorian); f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "yyyy-MM-dd"
                let c = Vyva.cached; e = Entry(date: .now, data: c?.date == f.string(from: .now) ? c : nil, warning: "Sem conexão")
            }
            completion(Timeline(entries: [e], policy: .after(.now.addingTimeInterval(30 * 60))))
        }
    }
}

// MARK: telas
private func n(_ x: Double) -> String { x.formatted(.number.precision(.fractionLength(0)).locale(Locale(identifier: "pt_BR"))) }
struct Bar: View {
    let value: Double
    var body: some View { GeometryReader { g in ZStack(alignment: .leading) { Capsule().fill(.quaternary); Capsule().fill(lime).frame(width: g.size.width * min(1, max(0, value))) } }.frame(height: 9).accessibilityHidden(true) }
}
struct Frame<C: View>: View {
    let e: Entry, route: String; var field = false
    @ViewBuilder let content: (Summary) -> C
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            if let s = e.data { content(s); if let w = e.warning { Text(w).font(.caption2).opacity(0.8) } }
            else { Text("VYVA").font(.headline); Text(e.warning ?? "Carregando").font(.subheadline) }
        }.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            .foregroundStyle(field ? AnyShapeStyle(.white) : AnyShapeStyle(.primary))
            .containerBackground(for: .widget) { field ? pink : Color(.systemBackground) }.widgetURL(Vyva.link(route))
    }
}
struct WaterView: View { let e: Entry; var body: some View { Frame(e: e, route: "agua") { s in
    Text("Água").font(.subheadline).foregroundStyle(.secondary); Text("\(n(s.water.ml)) ml").font(.title2.bold()).minimumScaleFactor(0.7); Bar(value: s.water.goal > 0 ? s.water.ml / s.water.goal : 0); Text("de \(n(s.water.goal)) ml").font(.caption).foregroundStyle(.secondary)
    Button(intent: AddWater(ml: s.water.cup)) { Text("+ \(n(s.water.cup)) ml").font(.subheadline.bold()).frame(maxWidth: .infinity) }.tint(pink).buttonStyle(.borderedProminent)
} } }
struct HabitsView: View {
    let e: Entry; @Environment(\.widgetFamily) private var family
    var body: some View { Frame(e: e, route: "habitos") { s in
        HStack { Text("Hábitos").font(.headline); Spacer(); Text("\(s.habits.filter(\.done).count) de \(s.habits.count)").font(.subheadline).foregroundStyle(.secondary) }
        if s.habits.isEmpty { Text("Nada previsto para hoje").font(.subheadline) }
        ForEach(s.habits.prefix(family == .systemLarge ? 8 : 3)) { h in
            Button(intent: ToggleHabit(habit: h.id, done: !h.done)) { HStack { Text(h.name).lineLimit(1); Spacer(); ZStack { Circle().strokeBorder(.secondary, lineWidth: h.done ? 0 : 2); if h.done { Circle().fill(lime); Image(systemName: "checkmark").font(.caption.bold()).foregroundStyle(coal) } }.frame(width: 26, height: 26) }.contentShape(Rectangle()) }
                .buttonStyle(.plain).accessibilityLabel(h.name).accessibilityValue(h.done ? "Feito" : "Não feito")
        }
    } }
}
struct WorkoutView: View { let e: Entry; var body: some View { Frame(e: e, route: "treino", field: true) { s in
    Text("Treino de hoje").font(.subheadline); Text(s.workout?.name ?? "Sem treino hoje").font(.title3.bold()).lineLimit(2).minimumScaleFactor(0.8); Text(s.workout.map { $0.done ? "Concluído" : $0.next.map { "Próximo: \($0)" } ?? "\($0.exercises) exercícios" } ?? "Ver o plano").font(.subheadline)
} } }
struct ProgressViewW: View { let e: Entry; var body: some View { Frame(e: e, route: "relatorios") { s in let p = s.progress
    Text("Minha semana").font(.subheadline).foregroundStyle(.secondary); Text(p.planned > 0 ? "\(p.week) de \(p.planned) treinos" : "\(p.week) treinos").font(.title3.bold()).minimumScaleFactor(0.7); Bar(value: p.planned > 0 ? Double(p.week) / Double(p.planned) : 0); Text("\(p.habitsPct)% dos hábitos").font(.caption).foregroundStyle(.secondary)
} } }
struct NutritionView: View { let e: Entry; var body: some View { Frame(e: e, route: "nutricao") { s in let q = s.nutrition
    Text("Nutrição").font(.subheadline).foregroundStyle(.secondary); Text("\(n(Double(q.kcal))) kcal").font(.title3.bold()).minimumScaleFactor(0.7); Bar(value: q.kcalGoal.map { $0 > 0 ? Double(q.kcal) / Double($0) : 0 } ?? 0); Text("P \(q.protein)  C \(q.carbs)  G \(q.fat) g").font(.caption).foregroundStyle(.secondary).accessibilityLabel("Proteínas \(q.protein), carboidratos \(q.carbs), gorduras \(q.fat) gramas")
    if let x = q.next { Text("\(x.time) \(x.name ?? "próxima refeição")").font(.caption).lineLimit(1) }
} } }

// MARK: widgets
struct WaterWidget: Widget { var body: some WidgetConfiguration { StaticConfiguration(kind: "agua", provider: Provider()) { WaterView(e: $0) }.configurationDisplayName("Água").description("Progresso do dia e um toque para registrar.").supportedFamilies([.systemSmall]) } }
struct HabitsWidget: Widget { var body: some WidgetConfiguration { StaticConfiguration(kind: "habitos", provider: Provider()) { HabitsView(e: $0) }.configurationDisplayName("Hábitos").description("Marque os hábitos de hoje.").supportedFamilies([.systemMedium, .systemLarge]) } }
struct WorkoutWidget: Widget { var body: some WidgetConfiguration { StaticConfiguration(kind: "treino", provider: Provider()) { WorkoutView(e: $0) }.configurationDisplayName("Treino de hoje").description("O treino do dia.").supportedFamilies([.systemSmall, .systemMedium]) } }
struct ProgressWidget: Widget { var body: some WidgetConfiguration { StaticConfiguration(kind: "progresso", provider: Provider()) { ProgressViewW(e: $0) }.configurationDisplayName("Minha semana").description("Treinos e hábitos da semana.").supportedFamilies([.systemSmall, .systemMedium]) } }
struct NutritionWidget: Widget { var body: some WidgetConfiguration { StaticConfiguration(kind: "nutricao", provider: Provider()) { NutritionView(e: $0) }.configurationDisplayName("Nutrição").description("Calorias, proteína e próxima refeição.").supportedFamilies([.systemSmall, .systemMedium]) } }
@main struct VyvaWidgetBundle: WidgetBundle { var body: some Widget { WaterWidget(); HabitsWidget(); WorkoutWidget(); ProgressWidget(); NutritionWidget() } }
