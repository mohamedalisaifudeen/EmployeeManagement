import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeManagementPage } from './employee-management-page';

describe('EmployeeManagementPage', () => {
  let component: EmployeeManagementPage;
  let fixture: ComponentFixture<EmployeeManagementPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeManagementPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeManagementPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
