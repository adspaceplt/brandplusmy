document.getElementById('enquiry-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = new FormData(this), via = e.submitter ? e.submitter.value : 'whatsapp';
  var text = 'Name: ' + f.get('name') + '\nEmail: ' + f.get('Work-Email') +
    '\nContact: ' + f.get('Contact-Number') + '\n\n' + f.get('Message');
  location.href = via === 'email'
    ? 'mailto:enquiry@brandplus.com.my?subject=' + encodeURIComponent('Website enquiry from ' + f.get('name')) + '&body=' + encodeURIComponent(text)
    : 'https://wa.me/60127137933?text=' + encodeURIComponent(text);
});
