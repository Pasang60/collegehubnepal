import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ContactUsService} from './contact-us.service';
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent implements OnInit {
  contactForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactUsService,
    private toast: ToastrService
  ) {
  }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(98|97|96)[0-9]{8}$/)
        ]
      ],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required]],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.contactService.sendContactForm(this.contactForm.value).subscribe({
      next: (res) => {
        this.toast.success('Message sent successfully!');
        this.contactForm.reset();
        this.submitted = false;
      },
      error: (err) => {
        this.toast.error('Error sending message.');
        console.error('Error sending message', err);
      }
    });
  }
}
