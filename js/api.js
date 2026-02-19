async function getRandomName() {
    try {
        const response = await fetch("https://randomuser.me/api");

        if (!response.ok) {
            throw new Error("API svarade med fel statuskod");
        }

        const data = await response.json();

        if (data.results[0].name.first) {
            return data.results[0].name.first;
        } else {
            throw new Error("Namnet saknas i API-requesten");
        }

    } catch (error) {
        console.log("API-fel:", error);
        alert("Kunde inte hämta från API");
        return "Name 404";
    }
}
