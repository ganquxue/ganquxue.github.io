(function(){
var URL="https://script.google.com/macros/s/AKfycbyCRkCeUdLp8U8bZb1smfi9WNbNLwBLAoQJGCVbeRhmM9AhKORdYP0h_RJxxt-NhBc4/exec", box=document.getElementById("fb"); if(!box) return;
var css=document.createElement("style"); css.textContent=".fbx{background:#fff;color:#14244F;border-radius:18px;padding:16px;display:grid;gap:10px;max-width:560px}.fbx label{font-weight:800;font-size:14px}.fbx select,.fbx textarea{font:inherit;font-size:16px;padding:10px;border:2px solid #cfd6e6;border-radius:12px;width:100%;box-sizing:border-box}.fbx textarea{min-height:110px}.fbx button{font:inherit;font-weight:900;font-size:17px;background:#FFD447;color:#14244F;border:0;border-radius:999px;padding:12px;cursor:pointer}.fbx small{color:#566}.fbx .ok{color:#0a7d3b;font-weight:800}";
document.head.appendChild(css);
box.innerHTML='<form class="fbx"><label>想回報什麼？<select name="type"><option>題目有問題</option><option>遊戲出錯</option><option>建議</option><option>刪除資料</option><option>其他</option></select></label><label>內容<textarea name="msg" maxlength="600" required placeholder="請寫清楚是哪一題、哪個畫面。請不要寫孩子的真實姓名、電話或地址。"></textarea></label><button type="submit">送出回報</button><small id="fbs">這裡不需要寫聯絡方式。我們會依回報改進；刪除資料請寫遊戲帳號。</small></form>';
var f=box.querySelector("form"), st=box.querySelector("#fbs");
f.addEventListener("submit",function(e){e.preventDefault(); var d={type:f.type.value,msg:f.msg.value.trim(),page:location.pathname.slice(-60)};
 if(d.msg.length<2){st.textContent="請寫一下內容";return;}
 st.textContent="送出中…"; f.querySelector("button").disabled=true;
 fetch(URL,{method:"POST",mode:"no-cors",body:JSON.stringify(d),headers:{"Content-Type":"text/plain;charset=utf-8"}}).then(function(){f.reset();st.className="ok";st.textContent="已收到，謝謝你！";}).catch(function(){st.textContent="送出失敗，請稍後再試";}).then(function(){f.querySelector("button").disabled=false;});
});
})();
