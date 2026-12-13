package com.tawfiq.physics;

import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getBridge().getWebView().addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void secure(final boolean on) {
                runOnUiThread(new Runnable() {
                    public void run() {
                        if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
                        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
                    }
                });
            }
        }, "AndroidSecure");
    }
}
