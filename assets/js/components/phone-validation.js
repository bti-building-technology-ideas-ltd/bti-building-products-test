(() => {
  const library = window.libphonenumber;
  const defaultCountry = 'BD';
  const countryNames = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'code' });
  const countries = library?.getCountries().map(code => ({
    code, label: countryNames.of(code) + ' (+' + library.getCountryCallingCode(code) + ')'
  })).sort((a, b) => a.label.localeCompare(b.label));

  function normalize(value, country) {
    const candidate = value
      .replace(/[\u0660-\u0669]/g, digit => String(digit.charCodeAt(0) - 0x0660))
      .replace(/[\u06f0-\u06f9]/g, digit => String(digit.charCodeAt(0) - 0x06f0))
      .replace(/[\u09e6-\u09ef]/g, digit => String(digit.charCodeAt(0) - 0x09e6))
      .replace(/[\s().\-\u2010-\u2014]/g, '');
    if (!/^\+?[0-9]+$/.test(candidate)) return '';
    const options = { defaultCountry: country, extract: false };
    const parsed = library.parsePhoneNumberFromString(candidate, options);
    if (parsed?.isValid()) return parsed.number;
    // A national number may have been pasted with its selected calling code and no plus.
    const callingCode = library.getCountryCallingCode(country);
    if (candidate.startsWith(callingCode)) {
      const international = library.parsePhoneNumberFromString('+' + candidate, { extract: false });
      if (international?.isValid()) return international.number;
    }
    return '';
  }

  function attach(input) {
    const label = input.closest('label');
    const field = document.createElement('div');
    field.className = 'phone-field';
    label.before(field);
    const countryLabel = document.createElement('label');
    countryLabel.textContent = 'Country / region';
    const select = document.createElement('select');
    select.autocomplete = 'tel-country-code';
    if (countries) {
      for (const { code, label: name } of countries) select.add(new Option(name, code));
      select.value = defaultCountry;
    } else {
      select.add(new Option('Bangladesh (+880)', defaultCountry));
      select.disabled = true;
    }
    countryLabel.append(select);
    const error = document.createElement('p');
    error.className = 'phone-error';
    error.id = input.form.id + '-phone-error';
    error.setAttribute('aria-live', 'polite');
    input.setAttribute('aria-describedby', error.id);
    field.append(countryLabel, label, error);

    let touched = false;
    function validate(show = touched) {
      const value = input.value.trim();
      let number = '';
      let message = '';
      if (value && library) number = normalize(value, select.value);
      if (!value && input.required) message = 'Enter a phone number.';
      else if (value && !library) message = 'Phone validation is unavailable. Please reload and try again.';
      else if (value && !number) message = 'Enter a valid phone number for the selected country, or use + and the country code.';
      input.setCustomValidity(message);
      if (show) {
        if (message) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
        if (error.textContent !== message) error.textContent = message;
      }
      return number;
    }

    input.addEventListener('input', () => validate());
    input.addEventListener('blur', () => { touched = true; validate(); });
    input.addEventListener('invalid', () => { touched = true; validate(); });
    select.addEventListener('change', () => validate(touched || !!input.value.trim()));
    return validate;
  }

  window.BTI.attachPhoneValidation = attach;
})();
