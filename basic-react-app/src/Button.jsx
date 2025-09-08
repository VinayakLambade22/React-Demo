function printHello() {
    console.log("Hello");
}

function printWorld() {
    console.log("World");
}
export default function Button() {
  return (
    <div>
      <button onClick={printHello}>Click me!</button>
      <p onClick={printWorld}>this parah is for event demo</p>
    </div>
  );
}
