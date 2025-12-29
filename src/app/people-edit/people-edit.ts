import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PeopleService } from '../services/people';

@Component({
  selector: 'app-people-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './people-edit.html',
})
export class PeopleEditComponent implements OnInit {
  id!: number;
  person: any = {};

  constructor(
    private route: ActivatedRoute,
    private service: PeopleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getPersonById(this.id).subscribe((data: any) => {
      this.person = data;
    });
  }

  update(): void {
    this.service.updatePerson(this.id, this.person).subscribe(() => {
      alert('Person Updated');
      this.router.navigate(['/']);
    });
  }
}
