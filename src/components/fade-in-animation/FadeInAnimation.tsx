import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(40px);
    /* transform: scale(0.8); */
  }
  to {
    opacity: 1;
    transform: translateX(0);
    /* transform: scale(1); */
  }
`;

type FadeInAnimationProps = {
  delay?: number;
  additionalDelay?: number;
  index?: number;
  children: React.ReactNode;
}

const Container = styled.div<FadeInAnimationProps>`
  animation: ${fadeIn} ${props   => props.delay}ms;
`

export function FadeInAnimation({delay = 500, additionalDelay = 50, index = 1, children }: FadeInAnimationProps) {
  return (
    <Container delay={delay + additionalDelay * index}>
      {children}
    </Container>
  );
}