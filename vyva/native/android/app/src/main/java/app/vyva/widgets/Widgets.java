package app.vyva.widgets;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;
import java.text.NumberFormat;
import java.time.LocalDate;
import java.util.Locale;
import java.util.UUID;
import org.json.JSONArray;
import org.json.JSONObject;

/** Cinco widgets que compartilham o mesmo resumo. Marcar em um atualiza todos. */
public abstract class Widgets extends AppWidgetProvider {
    static final String WATER = "app.vyva.WATER", HABIT = "app.vyva.HABIT", REFRESH = "app.vyva.REFRESH";
    private static final Class<?>[] ALL = { Agua.class, Habitos.class, Treino.class, Progresso.class, Nutricao.class };
    private static final int[] ROW = { R.id.row0, R.id.row1, R.id.row2, R.id.row3, R.id.row4, R.id.row5 }, NAME = { R.id.name0, R.id.name1, R.id.name2, R.id.name3, R.id.name4, R.id.name5 }, CHECK = { R.id.check0, R.id.check1, R.id.check2, R.id.check3, R.id.check4, R.id.check5 };

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { work(c, null, null); }
    @Override public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (WATER.equals(a) || HABIT.equals(a) || REFRESH.equals(a)) work(c, a, i); else super.onReceive(c, i);
    }

    private void work(Context context, String action, Intent i) {
        final Context c = context.getApplicationContext(); final PendingResult r = goAsync();
        new Thread(() -> {
            try {
                String path = "summary"; JSONObject body = null;
                if (WATER.equals(action)) { path = "water"; body = new JSONObject().put("ml", i.getIntExtra("ml", 200)).put("id", UUID.randomUUID().toString()); }
                if (HABIT.equals(action)) { path = "habit"; body = new JSONObject().put("id", i.getStringExtra("id")).put("done", i.getBooleanExtra("done", true)); }
                draw(c, Api.call(c, path, body), null);
            } catch (Api.Denied e) { draw(c, null, "Conecte no app VYVA Widgets"); }
            catch (Exception e) { draw(c, Api.cached(c), action == null || REFRESH.equals(action) ? "Sem conexão. Toque para tentar" : "Não registrado: sem conexão"); }
            finally { r.finish(); }
        }).start();
    }

    static void refresh(Context c) { c.sendBroadcast(new Intent(c, Agua.class).setAction(REFRESH)); }

    static void draw(Context c, JSONObject s, String warn) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        /* resumo de outro dia não vale para hoje */
        if (s != null && !LocalDate.now().toString().equals(s.optString("date")) && warn != null) s = null;
        for (Class<?> k : ALL) {
            int[] ids = m.getAppWidgetIds(new ComponentName(c, k)); if (ids.length == 0) continue;
            RemoteViews v;
            try { v = view(c, k, s, warn); } catch (Exception e) { v = new RemoteViews(c.getPackageName(), layout(k)); }
            m.updateAppWidget(ids, v);
        }
    }

    private static int layout(Class<?> k) { return k == Agua.class ? R.layout.w_agua : k == Habitos.class ? R.layout.w_habitos : k == Treino.class ? R.layout.w_treino : k == Progresso.class ? R.layout.w_progresso : R.layout.w_nutricao; }
    private static String n(long x) { return NumberFormat.getIntegerInstance(new Locale("pt", "BR")).format(x); }
    private static int pct(double a, double b) { return b <= 0 ? 0 : (int) Math.min(100, Math.round(a / b * 100)); }

    private static String macro(JSONObject q, String l, String k) throws Exception { return l + " " + n(q.getLong(k)) + (q.isNull(k + "Goal") ? "" : "/" + n(q.getLong(k + "Goal"))) + " g"; }

    static RemoteViews view(Context c, Class<?> k, JSONObject s, String warn) throws Exception {
        RemoteViews v = new RemoteViews(c.getPackageName(), layout(k)); String route = "hoje";
        if (s != null) {
            if (k == Agua.class) {
                route = "agua"; JSONObject w = s.getJSONObject("water"); int cup = w.getInt("cup");
                v.setTextViewText(R.id.big, n(w.getLong("ml")) + " ml"); v.setProgressBar(R.id.bar, 100, pct(w.getDouble("ml"), w.getDouble("goal")), false);
                v.setTextViewText(R.id.sub, "de " + n(w.getLong("goal")) + " ml"); v.setTextViewText(R.id.action, "+ " + n(cup) + " ml");
                v.setOnClickPendingIntent(R.id.action, send(c, k, 1, new Intent(WATER).putExtra("ml", cup)));
            } else if (k == Habitos.class) {
                route = "habitos"; JSONArray h = s.getJSONArray("habits"); int done = 0;
                for (int i = 0; i < h.length(); i++) if (h.getJSONObject(i).getBoolean("done")) done++;
                v.setTextViewText(R.id.sub, h.length() == 0 ? "Nada previsto para hoje" : done + " de " + h.length() + " hoje");
                for (int i = 0; i < ROW.length; i++) {
                    if (i >= h.length()) { v.setViewVisibility(ROW[i], View.GONE); continue; }
                    JSONObject x = h.getJSONObject(i); boolean on = x.getBoolean("done"); String name = x.getString("name");
                    v.setViewVisibility(ROW[i], View.VISIBLE); v.setTextViewText(NAME[i], name); v.setImageViewResource(CHECK[i], on ? R.drawable.on : R.drawable.off);
                    v.setContentDescription(CHECK[i], (on ? "Desmarcar " : "Marcar ") + name);
                    v.setOnClickPendingIntent(ROW[i], send(c, k, 10 + i, new Intent(HABIT).putExtra("id", x.getString("id")).putExtra("done", !on)));
                }
            } else if (k == Treino.class) {
                route = "treino"; JSONObject w = s.optJSONObject("workout");
                v.setTextViewText(R.id.big, w == null ? "Sem treino hoje" : w.getString("name")); v.setTextViewText(R.id.sub, w == null ? "Toque para ver o plano" : w.getBoolean("done") ? "Concluído" : !w.isNull("next") ? "Próximo: " + w.getString("next") : w.getInt("exercises") + " exercícios");
            } else if (k == Progresso.class) {
                route = "relatorios"; JSONObject p = s.getJSONObject("progress"); int week = p.getInt("week"), plan = p.getInt("planned");
                v.setTextViewText(R.id.big, plan > 0 ? week + " de " + plan + " treinos" : week + (week == 1 ? " treino" : " treinos")); v.setProgressBar(R.id.bar, 100, pct(week, plan), false); v.setTextViewText(R.id.sub, p.getInt("habitsPct") + "% dos hábitos da semana");
            } else {
                route = "nutricao"; JSONObject q = s.getJSONObject("nutrition"); boolean goal = !q.isNull("kcalGoal");
                v.setTextViewText(R.id.big, n(q.getLong("kcal")) + (goal ? " / " + n(q.getLong("kcalGoal")) : "") + " kcal"); v.setProgressBar(R.id.bar, 100, goal ? pct(q.getDouble("kcal"), q.getDouble("kcalGoal")) : 0, false);
                v.setTextViewText(R.id.sub, macro(q, "P", "protein") + "  " + macro(q, "C", "carbs") + "  " + macro(q, "G", "fat"));
                JSONObject x = q.optJSONObject("next"); v.setTextViewText(R.id.next, x == null ? "" : x.getString("time") + " " + (x.isNull("name") ? "próxima refeição" : x.getString("name")));
            }
        }
        if (warn != null) { v.setTextViewText(R.id.sub, warn); v.setOnClickPendingIntent(R.id.root, Api.server(c) == null ? app(c) : send(c, k, 2, new Intent(REFRESH))); }
        else v.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(c, route.hashCode(), new Intent(Intent.ACTION_VIEW, Uri.parse(Api.server(c) + "/#" + route)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        return v;
    }
    private static PendingIntent app(Context c) { return PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE); }
    private static PendingIntent send(Context c, Class<?> k, int code, Intent i) { return PendingIntent.getBroadcast(c, code, i.setClass(c, k), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE); }

    public static final class Agua extends Widgets { }
    public static final class Habitos extends Widgets { }
    public static final class Treino extends Widgets { }
    public static final class Progresso extends Widgets { }
    public static final class Nutricao extends Widgets { }
}
