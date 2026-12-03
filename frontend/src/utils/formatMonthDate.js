const formatMonthDate = (date) => {
    if (!date) return ''
  
    const [year, month, day] = date.split('-')
  
    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }
  
  export default formatMonthDate