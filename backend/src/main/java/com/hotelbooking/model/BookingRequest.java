package com.hotelbooking.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public class BookingRequest {
  @NotBlank(message = "Guest name is required")
  private String guestName;

  @NotBlank(message = "Email is required")
  @Email(message = "Email should be valid")
  private String email;

  @NotBlank(message = "Room type is required")
  private String roomType;

  @NotBlank(message = "Check-in date is required")
  private String checkIn;

  @NotBlank(message = "Check-out date is required")
  private String checkOut;

  @Positive(message = "Guests must be greater than zero")
  private int guests;

  public BookingRequest() {
  }

  public BookingRequest(String guestName, String email, String roomType, String checkIn, String checkOut, int guests) {
    this.guestName = guestName;
    this.email = email;
    this.roomType = roomType;
    this.checkIn = checkIn;
    this.checkOut = checkOut;
    this.guests = guests;
  }

  public String getGuestName() {
    return guestName;
  }

  public void setGuestName(String guestName) {
    this.guestName = guestName;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public String getRoomType() {
    return roomType;
  }

  public void setRoomType(String roomType) {
    this.roomType = roomType;
  }

  public String getCheckIn() {
    return checkIn;
  }

  public void setCheckIn(String checkIn) {
    this.checkIn = checkIn;
  }

  public String getCheckOut() {
    return checkOut;
  }

  public void setCheckOut(String checkOut) {
    this.checkOut = checkOut;
  }

  public int getGuests() {
    return guests;
  }

  public void setGuests(int guests) {
    this.guests = guests;
  }
}
