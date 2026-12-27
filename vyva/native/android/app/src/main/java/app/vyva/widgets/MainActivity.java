package app.vyva.widgets;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.text.InputType;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** Tela única: conectar o aparelho e explicar como pôr os widgets. */
public final class MainActivity extends Activity {
    @Override protected void onCreate(Bundle b) { super.onCreate(b); show(null); }

    private void show(String msg) {
        int p = Math.round(24 * getResources().getDisplayMetrics().density);
        LinearLayout l = new LinearLayout(this); l.setOrientation(LinearLayout.VERTICAL); l.setPadding(p, p * 2, p, p); l.setFitsSystemWindows(true);
        ScrollView s = new ScrollView(this); s.addView(l); setContentView(s);
        text(l, "VYVA Widgets", 30); String server = Api.server(this);
        if (server == null) {
            text(l, "No VYVA, abra Perfil, Conta, Widgets do celular. Crie um código para este aparelho e cole aqui.", 16);
            EditText e = new EditText(this); e.setHint("Código do aparelho"); e.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD); e.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO); l.addView(e);
            if (msg != null) text(l, msg, 16);
            button(l, "Conectar", () -> { if (Api.connect(this, e.getText().toString())) test(); else show("Código incompleto. Copie de novo no VYVA."); });
        } else {
            text(l, msg != null ? msg : "Conectado a " + Uri.parse(server).getHost(), 16);
            text(l, "Para adicionar: segure um espaço vazio da tela inicial, toque em Widgets e procure VYVA. O Android atualiza a cada 30 minutos; ao tocar em água ou hábito, a mudança é imediata.", 16);
            button(l, "Abrir o VYVA", () -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(server + "/"))));
            button(l, "Atualizar widgets", this::test);
            button(l, "Desconectar", () -> { Api.disconnect(this); Widgets.draw(this, null, "Conecte no app VYVA Widgets"); show(null); });
        }
    }
    private void test() {
        new Thread(() -> {
            String m; try { Api.call(this, "summary", null); m = null; } catch (Api.Denied e) { Api.disconnect(this); m = "O VYVA recusou este código. Crie outro."; } catch (Exception e) { m = "Sem conexão com o VYVA agora. O código ficou salvo."; }
            final String r = m; Widgets.refresh(this); runOnUiThread(() -> show(r));
        }).start();
    }
    private void text(LinearLayout l, String t, int sp) { TextView v = new TextView(this); v.setText(t); v.setTextSize(sp); v.setPadding(0, 0, 0, Math.round(16 * getResources().getDisplayMetrics().density)); l.addView(v); }
    private void button(LinearLayout l, String t, Runnable r) { Button v = new Button(this); v.setText(t); v.setAllCaps(false); v.setOnClickListener((x) -> r.run()); l.addView(v); }
}
