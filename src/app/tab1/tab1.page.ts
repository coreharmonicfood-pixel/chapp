import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface User {
  id: string;
  name: string;
  survey1: string;
  survey2: string;
}
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})

export class Tab1Page {
  showSurvey1: Boolean = false;
  showSurvey2: Boolean = false;
  url: string = '';
  id: string = '';
  users: User[] = [{ id: '1111', name: 'Lindsay', survey2: 'https://tally.so/r/3NvYeb', survey1: 'https://tally.so/r/wdXDqN' },
  { id: '2222', name: 'Nicole', survey1: 'https://tally.so/r/mYXMD0', survey2: 'https://tally.so/r/nPLYM0' },
  { id: '3333', name: 'Jodi', survey1: 'https://tally.so/r/wz4rXE', survey2: 'https://tally.so/r/wQpY6k' },
  { id: '4444', name: 'Alicia', survey1: 'https://tally.so/r/3EE9j2', survey2: 'https://tally.so/r/nPLYM0' },
  ]
  trustedUrl1: SafeResourceUrl | null = null;
  trustedUrl2: SafeResourceUrl | null = null;
  videoUrl: SafeResourceUrl;
  result: any

  constructor(private sanitizer: DomSanitizer) {
    const url = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }


  //add to buttos likeed to the embed

  toggleSurvey1() {
    this.showSurvey1 = !this.showSurvey1
  }
  toggleSurvey2() {
    this.showSurvey2 = !this.showSurvey2
  }

  loadIframe() {
    this.result = this.users.find(user => user.id === this.id)
    if (this.result) {
      this.trustedUrl2 = this.sanitizer.bypassSecurityTrustResourceUrl(this.result.survey2)
      this.trustedUrl1 = this.sanitizer.bypassSecurityTrustResourceUrl(this.result.survey1);
    }

  }
}
