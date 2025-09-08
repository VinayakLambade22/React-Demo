import { useState, useEffect } from "react";
export default function Joker() {
  let [Joker, setJoke] = useState({});

  const URL = "https://official-joke-api.appspot.com/random_joke";
  const getNewJoke = async () => {
    const response = await fetch(URL);
    const jsonResponse = await response.json();
    setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
  };

  useEffect(() => {
    async function getFirstJoke() {
      const response = await fetch(URL);
      const jsonResponse = await response.json();
    //   console.log(jsonResponse);
      setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
    }
    getFirstJoke();
  }, []);

  return (
    <div>
      <h3>JOKER!</h3>
      <h2>{Joker.setup}</h2>
      <h2>{Joker.punchline}</h2>
      <button onClick={getNewJoke}>Get New Joke</button>
    </div>
  );
}
