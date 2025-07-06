import styled from 'styled-components';

const Input = styled.input`
  padding: 10px;
  border: 2px solid #ccc;
  border-radius: 5px;
  font-size: 1em;
  width: 100%;
  box-sizing: border-box; /* Garante que padding e border sejam incluídos na largura total */
  background-color: white;
  color: black; /* Define a cor do texto como preto */

  &:focus {
    border-color: #007bff;
    outline: none;
  }
`;

export default Input;