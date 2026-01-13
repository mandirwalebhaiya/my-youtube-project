let stompClient = null;
let user = null;

// STEP 2️⃣ – Connect
const socket = new SockJS("/ws");
stompClient = Stomp.over(socket);

// 🔕 disable debug logs
stompClient.debug = null;


stompClient.connect({}, () => {
    console.log("Connected");

    // STEP 3️⃣ – Subscribe meessages
    stompClient.subscribe("/topic/messages", (msg) => {

        //    console.log("RAW:", msg.body);
        const data = JSON.parse(msg.body);
        //    console.log("PARSED:", data);

        const li = document.createElement("li");
        //li.innerText = data.content + "        | " +data.time; 
        li.innerText = data.sender + " : " + data.content + " : " + data.time;
        document.getElementById("messages").appendChild(li);
    });

    stompClient.subscribe("/topic/users", (msg) => {

        //list of online users
        const usersListDiv = document.getElementById("onlineUsersList");
        usersListDiv.innerHTML = "<h3>Online Users:</h3>";

        data.forEach((username) => {
            const p = document.createElement("p");
            p.className = "online-user-item";
            p.innerText = username;
            usersListDiv.appendChild(p);
        });

        document.getElementById("allUsers").innerHTML = "<h3>All Users:" + data.length + "</h3>";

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
    }));
}


//connect user
function connect() {
    user = document.getElementById("uname").value;
    // document.getElementById("user-connection").innerHTML = "You are logged in as: " + user;
    document.getElementById("chat-box").style.display = "block";
    document.getElementById("user-connection").style.display = "none";

    stompClient.send("/app/addUser", {}, JSON.stringify({
        sender: user,
        type: "JOIN"
    }));

}


// reduces the user when leave the chat
window.addEventListener("beforeunload", function() {
    if (stompClient && user) {
        stompClient.send("/app/leave", {}, JSON.stringify({
            sender: user,
            type: "LEAVE"
        }));
    }
});