const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

const capitalizeWords = (str) => {
  if (!str) return '';
  return str.split(' ').map(word => capitalize(word)).join(' ');
};

const toTitleCase = (str) => {
  const smallWords = ['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with'];
  const words = str.toLowerCase().split(' ');

  return words.map((word, index) => {
    if (index === 0 || !smallWords.includes(word)) {
      return capitalize(word);
    }
    return word;
  }).join(' ');
};

const toCamelCase = (str) => {
  return str.replace(/[-_\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '');
};

const toSnakeCase = (str) => {
  return str.replace(/([A-Z])/g, '_$1').toLowerCase().replace(/^_/, '').replace(/[-\s]+/g, '_');
};

const toKebabCase = (str) => {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '').replace(/[_\s]+/g, '-');
};

const toPascalCase = (str) => {
  const camel = toCamelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
};

const reverse = (str) => {
  return str.split('').reverse().join('');
};

const truncate = (str, length, suffix = '...') => {
  if (str.length <= length) return str;
  return str.substring(0, length - suffix.length) + suffix;
};

const slugify = (str) => {
  return str.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
};

const removeWhitespace = (str) => {
  return str.replace(/\s+/g, '');
};

const normalizeWhitespace = (str) => {
  return str.replace(/\s+/g, ' ').trim();
};

const padStart = (str, length, char = ' ') => {
  return str.padStart(length, char);
};

const padEnd = (str, length, char = ' ') => {
  return str.padEnd(length, char);
};

const repeat = (str, count) => {
  return str.repeat(count);
};

const countWords = (str) => {
  return str.trim().split(/\s+/).filter(word => word.length > 0).length;
};

const countCharacters = (str, includeSpaces = true) => {
  return includeSpaces ? str.length : str.replace(/\s/g, '').length;
};

const extractNumbers = (str) => {
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
};

const removeNumbers = (str) => {
  return str.replace(/\d+/g, '');
};

const escapeHtml = (str) => {
  const htmlEntities = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return str.replace(/[&<>"']/g, char => htmlEntities[char]);
};

const unescapeHtml = (str) => {
  const htmlEntities = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'"
  };
  return str.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, entity => htmlEntities[entity]);
};

const stripTags = (str) => {
  return str.replace(/<[^>]*>/g, '');
};

const wrapText = (str, width) => {
  const words = str.split(' ');
  const lines = [];
  let currentLine = '';

  words.forEach(word => {
    if ((currentLine + word).length > width) {
      if (currentLine) lines.push(currentLine.trim());
      currentLine = word + ' ';
    } else {
      currentLine += word + ' ';
    }
  });

  if (currentLine) lines.push(currentLine.trim());
  return lines.join('\n');
};

const isPalindrome = (str) => {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
};

const levenshteinDistance = (str1, str2) => {
  const matrix = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
};

const similarity = (str1, str2) => {
  const distance = levenshteinDistance(str1, str2);
  const maxLength = Math.max(str1.length, str2.length);
  return maxLength === 0 ? 1 : 1 - distance / maxLength;
};

module.exports = {
  capitalize,
  capitalizeWords,
  toTitleCase,
  toCamelCase,
  toSnakeCase,
  toKebabCase,
  toPascalCase,
  reverse,
  truncate,
  slugify,
  removeWhitespace,
  normalizeWhitespace,
  padStart,
  padEnd,
  repeat,
  countWords,
  countCharacters,
  extractNumbers,
  removeNumbers,
  escapeHtml,
  unescapeHtml,
  stripTags,
  wrapText,
  isPalindrome,
  levenshteinDistance,
  similarity
};
