const dateFormat = (dateTime) => {
  const date = new Date(dateTime);

  const weekday = date.toLocaleString('en-IN', { weekday: 'short' }); // Mon
  const month = date.toLocaleString('en-IN', { month: 'long' }); // June
  const day = date.getDate(); // 30
  const time = date.toLocaleString('en-US', {
    hour: 'numeric',
    hour12: true,
  }).replace(' ', ''); // 8AM

  return `${weekday}, ${month} ${day} at ${time}`;
};

export default dateFormat;
