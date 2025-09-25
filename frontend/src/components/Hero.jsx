import styled from "styled-components";
import { motion } from "framer-motion";
import { Grow, textAnim, textDelay } from "../animation";
import { useNavigate } from "react-router-dom";
import qrImg from "../img/qr_code.png";
const Hero = () => {
  const navigate = useNavigate();
  return (
    <Container variants={textDelay} animate="show" initial="hidden">
      <TextDiv>
        <Over>
          <motion.h1 variants={textAnim}>Smart. Simple.</motion.h1>
        </Over>
        <Over>
          <motion.h1 variants={textAnim}>Scannable.</motion.h1>
        </Over>
        <Over>
          <motion.button
            variants={textAnim}
            onClick={() => {
              navigate("/generate");
            }}
          >
            Generate now
          </motion.button>
        </Over>
      </TextDiv>
      <Image>
        <motion.img variants={Grow} src={qrImg} alt="qrcode image" />
      </Image>
    </Container>
  );
};

const TextDiv = styled(motion.div)`
  /* min-height: 80vh; */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  font-family: "pixelify sans", sans-serif;
  flex: 1;
  h1 {
    font-size: 4rem;
  }
  div {
    margin: 0.5rem 0rem;
  }
  button {
    margin-top: 1.2rem;
    padding: 0.5rem 2rem;
    font-family: "pixelify sans", sans-serif;
    font-size: 1.3rem;
    border-radius: 8px;
    border: none;
    background: black;
    color: white;
    cursor: pointer;
    &:hover {
      background-color: #eaeaea;
      color: #030303;
      border: 1px solid black;
    }
  }
`;
const Over = styled(motion.div)`
  overflow: hidden;
`;
const Container = styled(motion.div)`
  min-height: 80vh;
  padding: 0rem 10rem;
  display: flex;
`;
const Image = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;

  img {
    width: 50%;
  }
`;
export default Hero;
