
  const button = document.getElementById("button");
  const statusss = document.getElementById("status");
  const joke = document.getElementById("joke");
    const joke2 = document.getElementById("joke2");

  button.addEventListener("click", handleEvent);

  async function handleEvent() {
    const url = "https://official-joke-api.appspot.com/random_joke";

    try {
      statusss.innerHTML = "Loading...";

      const response = await fetch(url);
      if (!response.ok) throw new Error(`Status: ${response.status}`);

      const data = await response.json();

      joke.innerHTML = `<strong>${data.setup}</strong>`;
      joke2.innerHTML = `${data.punchline}`;

      statusss.innerHTML = "Done";
    } catch (error) {
      statusss.innerHTML = "Error loading joke.";
      console.error(error);
    }
  }

