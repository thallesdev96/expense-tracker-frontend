export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

export const formatDisplayDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const parseCurrencyInput = (value) => {
  if (!value) return '';
  return value.replace(/[^0-9.]/g, '');
};

export const formatCurrencyInput = (value) => {
  if (!value) return '';
  const numericValue = parseCurrencyInput(value);
  if (!numericValue || numericValue === '.') return '';
  
  const parts = numericValue.split('.');
  const integerPart = parts[0] || '0';
  const decimalPart = parts[1] ? `.${parts[1].slice(0, 2)}` : '';
  
  if (integerPart === '0' && !decimalPart) return '';
  
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
  return `$${formattedInteger}${decimalPart}`;
};

