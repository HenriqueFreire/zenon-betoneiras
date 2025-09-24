
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from 'axios';
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';

const DatePickerContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;

  .react-datepicker-wrapper {
    width: 100%;
  }

  .react-datepicker__input-container input {
    padding: 10px;
  border: 2px solid #ccc;
  border-radius: 5px;
  font-size: 1em;
  width: 100%;
  box-sizing: border-box; 
  background-color: white;
  color: black; 
  }

  .react-datepicker__day--excluded {
    background-color: #ffcccc; 
    color: #555;
  }

  .react-datepicker__day--disabled {
    background-color: #e0e0e0; /* Cor de fundo para desabilitado */
    color: #ccc;
    cursor: not-allowed;
  }
`;

export const RentalDatePicker = ({ mixerSerialCode, onDatesChange }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [excludedDates, setExcludedDates] = useState([]);
  const [loadingDates, setLoadingDates] = useState(true);
  const [errorDates, setErrorDates] = useState(null);

  useEffect(() => {
    const fetchExcludedDates = async () => {
      if (!mixerSerialCode) return;

      try {
        setLoadingDates(true);
        const response = await axios.get(`http://localhost:3001/api/rentals/mixer/${mixerSerialCode}/availability`);
        const { excludedDates: backendExcludedDates } = response.data;

        // Converte as strings de data para objetos Date
        const datesAsObjects = backendExcludedDates.map(dateString => new Date(dateString + 'T00:00:00'));
        setExcludedDates(datesAsObjects);
      } catch (err) {
        setErrorDates('Erro ao carregar datas de locação existentes.');
        console.error(err);
      } finally {
        setLoadingDates(false);
      }
    };

    fetchExcludedDates();
  }, [mixerSerialCode]);

  useEffect(() => {
    onDatesChange(startDate, endDate);
  }, [startDate, endDate, onDatesChange]);

  const isDateExcluded = (date) => {
    return excludedDates.some(excludedDate => 
      date.getFullYear() === excludedDate.getFullYear() &&
      date.getMonth() === excludedDate.getMonth() &&
      date.getDate() === excludedDate.getDate()
    );
  };

  if (loadingDates) {
    return <DatePickerContainer>Carregando calendário...</DatePickerContainer>;
  }

  if (errorDates) {
    return <DatePickerContainer style={{ color: 'red' }}>{errorDates}</DatePickerContainer>;
  }

  return (
    <DatePickerContainer>
      <DatePicker
        selected={startDate}
        onChange={(date) => setStartDate(date)}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        minDate={(() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })()} // Define a data mínima como amanhã
        excludeDates={excludedDates}
        filterDate={date => !isDateExcluded(date)}
        placeholderText="Data de Início"
        dateFormat="dd/MM/yyyy"
        required
      />
      <DatePicker
        selected={endDate}
        onChange={(date) => setEndDate(date)}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        minDate={startDate ? startDate : (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })()} // Data mínima é a de início ou amanhã
        excludeDates={excludedDates}
        filterDate={date => !isDateExcluded(date)}
        placeholderText="Data de Término"
        dateFormat="dd/MM/yyyy"
        required
      />
    </DatePickerContainer>
  );
};