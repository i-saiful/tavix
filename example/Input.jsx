"use client";

import { Input } from "tavix";
export default function InputComponent() {
  return (
    <section className="flex flex-col gap-2">
      <Input label="Email" type="email" placeholder="Enter email" leadingIcon="mail" trailingIcon="circle-check" />
      <Input label="Password" type="password" placeholder="Enter password" leadingIcon="lock" />
      <Input label="Phone" type="tel" placeholder="Enter phone number" />
      <Input
        label="Search"
        placeholder="Search..."
        trailingIcon="search"
        onTrailingIconClick={() => {
          console.log("Search clicked");
        }}
      />
      <Input
        label="Clear"
        placeholder="Some value"
        trailingIcon="x"
        onTrailingIconClick={() => {
          console.log("Clear clicked");
        }}
      />
      <Input label="Password" type="password" placeholder="Enter password" />
      <Input label="Password" type="password" placeholder="Enter password" leadingIcon="lock" />
      <Input
        label="Username"
        placeholder="Enter username"
        helperText="Username must be at least 6 characters."
        required
      />
      <Input
        label="Email"
        type="email"
        placeholder="Enter email"
        error="Please enter a valid email address."
        disabled
      />
      <Input label="Username" placeholder="Enter username" leadingIcon="user" error="Username is required." readOnly />
      <Input label="Search" placeholder="Search..." trailingIcon="search" error="Search value is invalid." />
      <Input label="URL" type="url" placeholder="https://example.com" />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        error="Password must be at least 8 characters."
      />
    </section>
  );
}
