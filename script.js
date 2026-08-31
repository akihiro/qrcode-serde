import qrcode from "qrcode";

document.addEventListener("DOMContentLoaded", () => {
  const text = document.getElementById("text");
  if (!text) {
    console.error("Text input element not found");
    return;
  }
  const image = document.getElementById("image");
  if (!image) {
    console.error("Image element not found");
    return;
  }
  const encode = document.getElementById("encode");
  if (!encode) {
    console.error("Encode button element not found");
    return;
  }
  const decode = document.getElementById("decode");
  if (!decode) {
    console.error("Decode button element not found");
    return;
  }
  encode.addEventListener("click", () => {
    qrcode.toCanvas(image, text.value, (error) => {
      if (error) console.error(error);
    });
  });
  decode.addEventListener("click", () => {

  });
});
