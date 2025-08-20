import { Component } from '@angular/core';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NotificationsService } from './services/notifications.service';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private platform: Platform,
    private fcmService: NotificationsService
  ) {
    defineCustomElements(window);
    this.initializeApp();
  }
  initializeApp() {
    this.platform.ready().then(() => {
      SplashScreen.hide();
      StatusBar.setOverlaysWebView({ overlay: false });
      StatusBar.setStyle({ style: Style.Dark });
      this.fcmService.initPush();
    });
  }
}
