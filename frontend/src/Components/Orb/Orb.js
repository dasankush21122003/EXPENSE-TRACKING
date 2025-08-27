import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useWindowSize } from '../../utils/useWindowSize';

function Orb() {
  const { width, height } = useWindowSize();
  const animation = moveOrb(width * 0.3 || 300, height / 2 || 200); // fallback for initial render

  return <OrbStyled $animation={animation} />;
}

const moveOrb = (x = 300, y = 200) => keyframes`
  0% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(${x}px, ${y}px);
  }
  100% {
    transform: translate(0, 0);
  }
`;

// ✅ Use transient prop and css`` for animation
const OrbStyled = styled.div`
  width: 70vh;
  height: 70vh;
  position: absolute;
  top: 50%;
  left: 50%;
  margin-left: -35vh;
  margin-top: -35vh;
  border-radius: 50%;
  background: linear-gradient(180deg, #F56692 0%, #F2994A 100%);
  filter: blur(400px);
  ${({ $animation }) => css`
    animation: ${$animation} 1s alternate linear infinite;
  `}
`;

export default Orb;
