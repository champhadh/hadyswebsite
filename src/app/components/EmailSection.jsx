"use client"; // Add this directive at the top

import React, { useState } from 'react';
import Image from 'next/image';

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, subject, message } = e.target.elements;

    const data = {
      email: email.value,
      subject: subject.value,
      message: message.value,
    };

    const JSONdata = JSON.stringify(data);
    const endpoint = '/api/send';

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSONdata,
    };

    try {
      const response = await fetch(endpoint, options);
      const resData = await response.json();

      if (response.status === 200) {
        setEmailSubmitted(true);
        setError(null);
      } else {
        setEmailSubmitted(false);
        setError(resData.message);
      }
    } catch (err) {
      setEmailSubmitted(false);
      setError('Error sending email');
    }
  };

  // Hide the component from rendering
  return null;
};

export default EmailSection;
