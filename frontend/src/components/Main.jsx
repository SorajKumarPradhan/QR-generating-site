import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import axios from "axios";
import { motion } from "framer-motion";
import { textAnim } from "../animation";

const Main = () => {
  const [inputTxt, setInputTxt] = useState("");
  const [qrcode, setQrcode] = useState(null);
  const imgRef = useRef();
  const inputRef = useRef();

  console.log(imgRef.current);
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const btnHandler = async () => {
    const res = await axios.post(
      "http://localhost:3000/generate",
      {
        url: inputTxt,
      },
      {
        headers: {
          "content-type": "application/json",
        },
      }
    );
    console.log(res);
    setQrcode(res.data.img);
    inputRef.current.value = "";
  };
  //imgRef.current ? imgRef.current.src : ""
  return (
    <Hero variants={textAnim} initial="hidden" animate="show">
      <ImgSec>
        <img
          ref={imgRef}
          src={qrcode ? qrcode : ""}
          // alt={qrcode ? "Qr code" : ""}
        />

        {qrcode && (
          <a href={qrcode} download="QrCode.png">
            download
          </a>
        )}
      </ImgSec>
      <InputSec>
        <input
          onChange={(e) => {
            setInputTxt(e.target.value);
          }}
          ref={inputRef}
          type="text"
          placeholder="Type here.."
        />
        <button onClick={btnHandler}>Generate</button>
      </InputSec>
    </Hero>
  );
};
const Hero = styled(motion.div)`
  min-height: 90vh;
  padding: 0rem 10rem;

  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;
const ImgSec = styled.div`
  min-height: 40vh;
  width: 50%;
  border: none;
  border: 1px solid black;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: end;
  border-radius: 2rem;
  a {
    text-decoration: none;
    color: black;
    padding: 0.5rem 1.5rem;
    background-color: #0c0c0c;
    color: white;
    border-radius: 10px;
    font-size: 1.3rem;
    margin-bottom: 2rem;
    &:hover {
      background-color: #d0d0d7;
      color: #030303;
    }
  }
  img {
    margin-bottom: 2rem;
  }
`;
const InputSec = styled.div`
  margin-top: 2rem;
  width: 50%;
  display: flex;

  input {
    width: 80%;
    padding: 0.7rem 0.5rem;
    border-bottom-left-radius: 10px;
    border-top-left-radius: 10px;
    font-size: 1.4rem;
    border: none;
    border: 1px solid black;
  }
  button {
    width: 30%;
    font-size: 1.3rem;
    border: none;
    font-family: "pixelify sans", sans-serif;
    font-weight: lighter;
    border: 1px solid black;
    background-color: black;
    color: white;
    border-bottom-right-radius: 10px;
    border-top-right-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;
    &:hover {
      background-color: #d0d0d7;
      color: #030303;
    }
  }
`;
export default Main;
