import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PeopleService } from '../services/people';

@Component({
  selector: 'app-people-delete',
  standalone: true,
  template: '',
})
export class PeopleDeleteComponent implements OnInit {
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private service: PeopleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.deletePerson(this.id).subscribe(() => {
      alert('Person Deleted');
      this.router.navigate(['/']);
    });
  }
}
