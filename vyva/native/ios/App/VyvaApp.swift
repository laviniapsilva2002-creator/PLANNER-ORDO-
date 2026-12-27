import SwiftUI
import WidgetKit

@main struct VyvaApp: App { var body: some Scene { WindowGroup { Home() } } }

struct Home: View {
    @State private var code = ""
    @State private var server = Vyva.server
    @State private var message: String?
    @State private var busy = false
    @Environment(\.openURL) private var openURL

    var body: some View {
        NavigationStack {
            Form {
                if let server {
                    Section { Text(message ?? "Conectado a \(URL(string: server)?.host ?? server)") } footer: { Text("Para adicionar: segure um espaço vazio da tela inicial, toque em Editar, Adicionar Widget e procure VYVA. O iPhone decide quando atualizar; ao tocar em água ou hábito, a mudança é pedida na hora.") }
                    Section {
                        Button("Abrir o VYVA") { if let u = URL(string: server) { openURL(u) } }
                        Button("Atualizar widgets") { Task { await test() } }.disabled(busy)
                        Button("Desconectar", role: .destructive) { Vyva.disconnect(); self.server = nil; message = nil; WidgetCenter.shared.reloadAllTimelines() }
                    }
                } else {
                    Section { SecureField("Código do aparelho", text: $code).textInputAutocapitalization(.never).autocorrectionDisabled()
                        Button("Conectar") { if Vyva.connect(code) { code = ""; server = Vyva.server; Task { await test() } } else { message = "Código incompleto. Copie de novo no VYVA." } }.disabled(code.isEmpty)
                    } footer: { Text(message ?? "No VYVA, abra Perfil, Conta, Widgets do celular. Crie um código para este aparelho e cole aqui.") }
                }
            }.navigationTitle("VYVA Widgets").tint(Color(red: 0.88, green: 0.09, blue: 0.44))
        }
    }
    private func test() async {
        busy = true; defer { busy = false }
        do { try await Vyva.call("summary"); message = nil }
        catch VyvaError.denied { Vyva.disconnect(); server = nil; message = "O VYVA recusou este código. Crie outro." }
        catch { message = "Sem conexão com o VYVA agora. O código ficou salvo." }
        WidgetCenter.shared.reloadAllTimelines()
    }
}
