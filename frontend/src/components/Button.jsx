// frontend/src/components/Button.jsx

import styled from 'styled-components';

const Button = styled.button`
  background-color: #646cff;
  color: white;
  padding: 0.8em 1.5em;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
  transition: background-color 0.25s;

  &:hover {
    background-color: #535bf2;
  }

  &:focus,
  &:focus-visible {
    outline: 4px auto -webkit-focus-ring-color;
  }
`;

export default Button;
