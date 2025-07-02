// frontend/src/components/Input.jsx

import styled from 'styled-components';

const Input = styled.input`
  padding: 0.8em;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1em;
  width: 100%;
  box-sizing: border-box; /* Garante que padding e border sejam incluídos na largura total */

  &:focus {
    border-color: #646cff;
    outline: none;
  }
`;

export default Input;