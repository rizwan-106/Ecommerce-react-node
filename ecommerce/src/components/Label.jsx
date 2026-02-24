import React from 'react'

const Label = ({ text, mandatory }) => {
    return (
        <label>{text} <sup className='text-red-500'>{mandatory}</sup></label>
    )
}

export default Label