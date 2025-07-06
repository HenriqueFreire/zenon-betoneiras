import styled from 'styled-components';

const Button = styled.button.withConfig({
  shouldForwardProp: (prop) => !['primary', 'secondary', 'danger'].includes(prop),
})`
  padding: 0.75em 1.5em;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1em;
  transition: background-color 0.3s ease;

  background-color: ${props => 
    props.primary ? '#007bff' : 
    props.secondary ? '#6c757d' : 
    props.danger ? '#dc3545' : 
    '#007bff'
  };
  color: white;

  &:hover {
    opacity: 0.9;
  }
`;

export default Button;
