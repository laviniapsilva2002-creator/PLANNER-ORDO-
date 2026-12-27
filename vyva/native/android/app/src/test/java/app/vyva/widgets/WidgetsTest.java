package app.vyva.widgets;

import static org.junit.Assert.*;

import android.content.Context;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;

@RunWith(RobolectricTestRunner.class)
public class WidgetsTest {
    private Context c; private JSONObject s;
    @Before public void setUp() throws Exception {
        c = RuntimeEnvironment.getApplication(); assertTrue(Api.connect(c, "https://vyva.example/#abcdefghijklmnopqrstuvwxyz"));
        s = new JSONObject("{\"date\":\"2027-01-05\",\"water\":{\"ml\":1200,\"goal\":2000,\"cup\":300},\"habits\":[{\"id\":\"a\",\"name\":\"Leitura\",\"done\":true},{\"id\":\"b\",\"name\":\"Alongamento\",\"done\":false}],\"workout\":{\"name\":\"Pernas\",\"exercises\":6,\"done\":false,\"next\":\"Leg press\"},\"progress\":{\"week\":2,\"planned\":4,\"habitsPct\":80},\"nutrition\":{\"kcal\":1318,\"kcalGoal\":2100,\"protein\":66,\"proteinGoal\":100,\"carbs\":118,\"carbsGoal\":300,\"fat\":31,\"fatGoal\":null,\"next\":{\"slot\":\"jantar\",\"time\":\"20:00\",\"name\":null}}}");
    }
    private View show(Class<?> k, JSONObject d, String warn) throws Exception { return Widgets.view(c, k, d, warn).apply(c, new FrameLayout(c)); }
    private String text(View v, int id) { return ((TextView) v.findViewById(id)).getText().toString(); }

    @Test public void agua() throws Exception { View v = show(Widgets.Agua.class, s, null); assertEquals("1.200 ml", text(v, R.id.big)); assertEquals("+ 300 ml", text(v, R.id.action)); assertEquals(60, ((ProgressBar) v.findViewById(R.id.bar)).getProgress()); assertTrue(v.findViewById(R.id.action).hasOnClickListeners()); }
    @Test public void habitos() throws Exception { View v = show(Widgets.Habitos.class, s, null); assertEquals("1 de 2 hoje", text(v, R.id.sub)); assertEquals("Alongamento", text(v, R.id.name1)); assertEquals("Marcar Alongamento", v.findViewById(R.id.check1).getContentDescription()); assertEquals(View.GONE, v.findViewById(R.id.row2).getVisibility()); assertTrue(v.findViewById(R.id.row1).hasOnClickListeners()); }
    @Test public void treino() throws Exception { assertEquals("Próximo: Leg press", text(show(Widgets.Treino.class, s, null), R.id.sub)); s.put("workout", JSONObject.NULL); assertEquals("Sem treino hoje", text(show(Widgets.Treino.class, s, null), R.id.big)); }
    @Test public void progresso() throws Exception { View v = show(Widgets.Progresso.class, s, null); assertEquals("2 de 4 treinos", text(v, R.id.big)); assertEquals("80% dos hábitos da semana", text(v, R.id.sub)); }
    @Test public void nutricao() throws Exception { View v = show(Widgets.Nutricao.class, s, null); assertEquals("1.318 / 2.100 kcal", text(v, R.id.big)); assertEquals("P 66/100 g  C 118/300 g  G 31 g", text(v, R.id.sub)); assertEquals("20:00 próxima refeição", text(v, R.id.next)); }
    @Test public void semDados() throws Exception { for (Class<?> k : new Class<?>[] { Widgets.Agua.class, Widgets.Habitos.class, Widgets.Treino.class, Widgets.Progresso.class, Widgets.Nutricao.class }) assertEquals("Sem conexão", text(show(k, null, "Sem conexão"), R.id.sub)); }
    @Test public void codigo() { assertFalse(Api.connect(c, "http://vyva.example#abcdefghijklmnopqrstuvwxyz")); assertFalse(Api.connect(c, "abc")); }
}
