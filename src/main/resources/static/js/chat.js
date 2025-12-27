let stompClient = null;
let user = null;
  
// STEP 2️⃣ – Connect
  const socket = new SockJS("/ws");
  stompClient = Stomp.over(socket);

// 🔕 disable debug logs
  stompClient.debug = null;


  stompClient.connect({}, () => {
    console.log("Connected");

    // STEP 3️⃣ – Subscribe
    stompClient.subscribe("/topic/messages", (msg) => {
        
    //    console.log("RAW:", msg.body);
        const data = JSON.parse(msg.body);
   //     console.log("PARSED:", data);

      const li = document.createElement("li");
      //li.innerText = data.content + "        | " +data.time; 
      li.innerText = data.sender + " : " + data.content + " : " +data.time;
      document.getElementById("messages").appendChild(li);
    });
  });

  // STEP 4️⃣ – Send
  function sendMessage() {
    const text = document.getElementById("msg").value;
    stompClient.send("/app/send", {}, JSON.stringify({
            type: "CHAT",
            content: text,
            sender: user,
            time: new Date().toISOString()
            })
        );
  }

  
  //connect user
function connect() {
    user = document.getElementById("uname").value;
    document.getElementById("user-connection").innerHTML = "You are logged in as: " + user;
    document.getElementById("chat-box").style.display = "block";
   
}
