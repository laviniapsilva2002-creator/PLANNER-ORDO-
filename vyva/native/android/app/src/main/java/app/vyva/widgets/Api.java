package app.vyva.widgets;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

/** Conversa com o servidor do VYVA usando o código do aparelho, que só lê o resumo e marca água e hábitos. */
final class Api {
    static final class Denied extends IOException { }
    private static SharedPreferences prefs(Context c) { return c.getSharedPreferences("vyva", Context.MODE_PRIVATE); }
    static String server(Context c) { return prefs(c).getString("server", null); }

    /** Aceita o código copiado em Perfil, Conta, Widgets do celular: https://servidor#código */
    static boolean connect(Context c, String code) {
        String s = code.trim(); int i = s.indexOf('#');
        if (!s.startsWith("https://") || i < 12 || i > s.length() - 20) return false;
        prefs(c).edit().clear().putString("server", s.substring(0, i).replaceAll("/+$", "")).putString("token", s.substring(i + 1)).apply();
        return true;
    }
    static void disconnect(Context c) { prefs(c).edit().clear().apply(); }

    static JSONObject cached(Context c) {
        try { String s = prefs(c).getString("last", null); return s == null ? null : new JSONObject(s); } catch (Exception e) { return null; }
    }

    static JSONObject call(Context c, String path, JSONObject body) throws Exception {
        String server = server(c), token = prefs(c).getString("token", null);
        if (server == null || token == null) throw new Denied();
        HttpURLConnection h = (HttpURLConnection) new URL(server + "/api/widget/" + path).openConnection();
        try {
            h.setConnectTimeout(6000); h.setReadTimeout(6000); h.setInstanceFollowRedirects(false);
            h.setRequestProperty("Authorization", "Bearer " + token);
            if (body != null) { h.setRequestMethod("POST"); h.setDoOutput(true); h.setRequestProperty("Content-Type", "application/json"); h.getOutputStream().write(body.toString().getBytes(StandardCharsets.UTF_8)); }
            int code = h.getResponseCode();
            if (code == 401) throw new Denied();
            if (code != 200) throw new IOException("HTTP " + code);
            ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[4096]; int n;
            try (InputStream in = h.getInputStream()) { while ((n = in.read(b)) > 0) o.write(b, 0, n); }
            String s = o.toString("UTF-8"); JSONObject j = new JSONObject(s); prefs(c).edit().putString("last", s).apply(); return j;
        } finally { h.disconnect(); }
    }
}
