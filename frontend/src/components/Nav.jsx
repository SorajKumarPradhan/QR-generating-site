import styled from "styled-components";
import QrImg from "../img/qr.ico";
import { useNavigate } from "react-router-dom";

const Nav = () => {
  const navigate = useNavigate();
  return (
    <NavSec onClick={() => navigate("/")}>
      <img src={QrImg} />
      <h1>Qrzen</h1>
    </NavSec>
  );
};
const NavSec = styled.div`
  min-height: 10vh;
  display: flex;
  align-items: center;
  padding: 0.5rem 10rem;
  font-family: "pixelify sans", sans-serif;
  border-bottom: 1px solid black;
  cursor: pointer;

  img {
    width: 40px;
    height: 40px;
  }
`;
export default Nav;
