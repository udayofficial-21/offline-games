package com.studio21.playvora;
import android.app.Activity;
import android.os.Bundle;
import android.content.res.Configuration;
import android.webkit.*;
import android.view.*;
import java.io.IOException;

public class MainActivity extends Activity {
    private WebView web;
    private static final String HOME="https://playvora.invalid/index.html";
    private void syncTheme(){
        boolean night=(getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)==Configuration.UI_MODE_NIGHT_YES;
        web.evaluateJavascript("window.deviceTheme && window.deviceTheme("+night+")",null);
    }
    @Override public void onConfigurationChanged(Configuration config){
        super.onConfigurationChanged(config);
        syncTheme();
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web=new WebView(this);
        web.setBackgroundColor(0xff100f1b);
        web.setOnApplyWindowInsetsListener((v,insets)->{
            v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        setContentView(web);
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient(){
            @Override public void onPageFinished(WebView v,String url){syncTheme();}
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                if(HOME.equals(r.getUrl().toString())) try {
                    return new WebResourceResponse("text/html","utf-8",getAssets().open("index.html"));
                } catch(IOException e){throw new IllegalStateException(e);}
                return new WebResourceResponse("text/plain","utf-8",null);
            }
        });
        web.loadUrl(HOME);
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("window.goBack && goBack()",result->{if(!"true".equals(result)) finish();});
    }
    @Override protected void onPause(){web.evaluateJavascript("window.suspendGame && suspendGame()",null);web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();web.onResume();}
}

