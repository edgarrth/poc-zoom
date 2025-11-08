import { Component, OnInit, Inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';

import { ZoomMtg } from '@zoomus/websdk';

//  'Access-Control-Allow-Origin':'https://zoompoc.s3.amazonaws.com/',
    //'Access-Control-Allow-Origin':'https://zoompoc.s3.amazonaws.com',
    //'Access-Control-Allow-Origin':'*',
    //'Access-Control-Request-Methods': 'POST OPTIONS',
    //'Access-Control-Allow-Headers': '*'
const httpOptions = {
  headers: new HttpHeaders({ 
    'Access-Control-Allow-Origin': 'http://localhost:4200',
    'Content-Type': 'application/json'
  })
};

ZoomMtg.preLoadWasm();
ZoomMtg.prepareJssdk();

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {

  // setup your signautre endpoint here: https://github.com/zoom/websdk-sample-signature-node.js
  //signatureEndpoint = 'https://in0hypu81f.execute-api.us-east-1.amazonaws.com/Prod/signature'
  signatureEndpoint = 'https://hvn13ist94.execute-api.us-east-1.amazonaws.com'
  apiKey = 'mZQaqaxqSB-08-ceIHMJ1Q'
  meetingNumber = 3279469514
  role = 0
  leaveUrl = 'https://localhost'
  userName = ''
  userEmail = ''
  passWord = ''

  constructor(public httpClient: HttpClient, @Inject(DOCUMENT) document) {

  }

  ngOnInit() {

  }

  getSignature(nameas: string) {
    this.userName=nameas
    this.httpClient.post(this.signatureEndpoint, {
	    meetingNumber: this.meetingNumber,
	    role: this.role
    },httpOptions).toPromise().then((data: any) => {
      if(data.signature) {
        console.log(data.signature)
        this.startMeeting(data.signature)
      } else {
        console.log(data)
      }
    }).catch((error) => {
      console.log(error)
    })
  }

  startMeeting(signature) {

    document.getElementById('zmmtg-root').style.display = 'block'

    ZoomMtg.init({
      leaveUrl: this.leaveUrl,
      isSupportAV: true,
      success: (success) => {
        console.log(success)

        ZoomMtg.join({
          signature: signature,
          meetingNumber: this.meetingNumber,
          userName: this.userName,
          apiKey: this.apiKey,
          userEmail: this.userEmail,
          passWord: this.passWord,
          success: (success) => {
            console.log(success)
          },
          error: (error) => {
            console.log(error)
          }
        })

      },
      error: (error) => {
        console.log(error)
      }
    })
  }
}
