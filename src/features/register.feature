Feature: Create Account

Scenario: Verify account creation with valid details
  Given user is on the home page
  When user clicks on signin link
  And user clicks on create accont link
  And user enter name as "testName"
  And user enter email as "test@gmail.com"
  And user enter password as "test@123"
  And user enter confirm password as "test@123"
  And user click on signup button
  Then user should be navigated to account created successfully page


  Scenario:Verify account creation with Invalid details
  Given user is on the home page
  When user clicks on signin link
  And user clicks on create accont link
  And user enter name as "testName" 
  And user enter email as "testgmail.com"
  And user enter password as "test123"  
  And user enter confirm password as "test@123"
  And user click on signup button
  Then user should get error message "Login must be a valid email address."

  # Scenario:Verify account creation with different password
  # Given user is on the home page
  # When user clicks on signin link
  # And user clicks on create accont link
  # And user enter name as "testName"
  # And user enter email as "test@gmail.com"
  # And user enter password as "test@123"   
  # And user enter confirm password as "test@12"
  # And user click on signup button
  # Then user should get error message "Password and Confirm Password do not match."
  

