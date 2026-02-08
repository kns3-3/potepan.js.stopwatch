 let hour=0; //時間
 let min=0; //分
 let sec=0; //秒
 let millisec=0; //ミリ秒
 let timer; //タイマー格納用

function start_button(){ //スタートボタンを押したら以下の処理を実行する
  if(timer===undefined){ //タイマーが動いていなかったら(二重スタート防止)
     document.getElementById("start").disabled=true; //タイマーを動かすことが確定した時点で、スタートボタンを無効化する
     document.getElementById("stop").disabled=false; //タイマーを動かすことが確定した時点で、ストップボタンを有効化する
     document.getElementById("reset").disabled=false; //タイマーを動かすことが確定した時点で、リセットボタンを有効化する
     timer=setInterval(function(){
     millisec++; //ミリ秒を１増やす

    if(millisec>=10){ //ミリ秒が10以上になったら
     millisec=0; //ミリ秒を０にする
     sec++; //秒を１増やす
    }

    if(sec>=60){ //秒が60以上になったら
      sec=0; //秒を０にする
      min++; //分を１増やす
    }

    if(min>=60){ //分が60以上になったら
      min=0; //分を０にする
      hour++; //時間を１増やす
    }

 document.getElementById("display").textContent //idがdisplayの部分の中のテキストを次のように書き換える
      = hour+":"+min+":"+sec+":"+millisec;

  },100); //100m秒(0.1秒)ごとに処理を実行する
  }
}

function stop_button(){ //ストップボタンを押したら以下の処理を実行する
  clearInterval(timer); //タイマーをとめる(繰返しを解除する)
  timer=undefined; //タイマーが動いていない状態に戻す(再びスタートボタンを押せるようにする)
  document.getElementById("start").disabled=false; //ストップボタンを押した時点で、スタートボタンを有効化する
  document.getElementById("stop").disabled=true; //ストップボタンを押した時点で、ストップボタンを無効化する
  document.getElementById("reset").disabled=false; //ストップボタンを押した時点で、リセットボタンを有効化する
  }

function reset_button(){ //リセットボタンを押したら以下の処理を実行する
  clearInterval(timer); //タイマーをとめる(繰返しを解除する)
  timer=undefined; //clearをしてもtimerにはsetintervalのidが残ってる。タイマーが動いていない状態に戻る(再びスタートボタンを押せるようにする)
  hour=0; //時間を０に戻す
  min=0; //分を０に戻す
  sec=0; //秒を０に戻す
  millisec=0; //ミリ秒を０に戻す

  document.getElementById("display").textContent //idがdisplayの部分の中のテキストを次のように書き換える
      = hour+":"+min+":"+sec+":"+millisec;
  
  document.getElementById("start").disabled=false; //リセットボタンを押した時点で、スタートボタンを有効化する
  document.getElementById("stop").disabled=true; //リセットボタンを押した時点で、ストップボタンを無効化する
  document.getElementById("reset").disabled=true; //リセットボタンを押した時点で、リセットボタンを無効化する
}