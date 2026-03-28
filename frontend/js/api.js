const API_URL = "http://localhost:5000/api/items";

async function addItem(data){
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}

async function getItems(){
    const res = await fetch(API_URL);
    return await res.json();
}