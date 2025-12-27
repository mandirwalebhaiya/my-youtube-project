let stompClient = null;
let user = null;

var socket = new SockJS("/ws");
stompClient = Stomp.over(socket);

stompClient.connect({},()=>{

    stompClient.subscribe("/topic/messages", (msg)=>{
        console.log("Message received: ", msg.body);

        const data = JSON.parse(msg.body);
        
        const li = document.createElement("li");
        li.innerText = data.sender + " : " + data.content + " : " +data.time;
        document.getElementById("messages").appendChild(li);
    });

});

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