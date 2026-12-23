document.getElementById('enquiry-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = new FormData(this);
  var text = 'Source: Brandplus website, Contact Us form\nhttps://www.brandplus.my/contact-us\n\nName: ' + f.get('name') + '\nEmail: ' + f.get('Work-Email') +
    '\nContact: ' + f.get('Contact-Number') + '\n\n' + f.get('Message');
  location.href = 'mailto:enquiry@brandplus.com.my?subject=' + encodeURIComponent('Website enquiry from ' + f.get('name')) +
    '&body=' + encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
});
