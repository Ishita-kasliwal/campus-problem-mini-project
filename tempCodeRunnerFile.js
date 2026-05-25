function sendOtp(e) {
  var data = e.parameter;

  var otp = Math.floor(100000 + Math.random() * 900000);

  PropertiesService.getScriptProperties().setProperty("otp", otp);

  MailApp.sendEmail({
    to: data.email,
    subject: "OTP for Password Reset",
    body: "Your OTP is: " + otp
  });

  return ContentService.createTextOutput("OTP sent");
}