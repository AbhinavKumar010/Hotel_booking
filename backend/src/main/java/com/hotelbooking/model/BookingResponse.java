package com.hotelbooking.model;

public class BookingResponse {
  private String id;
  private String guestName;
  private String email;
  private String roomType;
  private String checkIn;
  private String checkOut;
  private int guests;
  private String status;

  public BookingResponse() {
  }

  public BookingResponse(String id, String guestName, String email, String roomType, String checkIn, String checkOut,
      int guests, String status) {
    this.id = id;
    this.guestName = guestName;
    this.email = email;
    this.roomType = roomType;
    this.checkIn = checkIn;
    this.checkOut = checkOut;
    this.guests = guests;
    this.status = status;
  }

  public String getId() {
    return id;
  }

  public void setId(String id) {
    this.id = id;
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

  public String getStatus() {
    return status;
  }

  public void setStatus(String status) {
    this.status = status;
  }
}
