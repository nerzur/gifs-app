import { DeployLog } from './../../interfaces/deployLog.interface';
import { map } from 'rxjs';
import { Component, inject, OnInit } from '@angular/core';
import { DeployService } from '../../services/deploy.service';
import { DatePipe, NgClass } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms"
import { dateTimeValidator } from 'src/app/shared/validators/custom-validators.validator';

@Component({
  selector: 'app-deploy-logs-page',
  imports: [NgClass, ReactiveFormsModule, DatePipe],
  templateUrl: './deployLogs-page.html',
})
export class DeployLogsPage implements OnInit {

  protected deployLogService = inject(DeployService);
  protected formBuilder = inject(FormBuilder);
  public deployLogs: DeployLog[] = [];

  isModalHidden: boolean = true;
  isEditing: boolean = false;

  //Reactive form using Form Fuilder
  form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', Validators.required],
    releaseDate: [null, [Validators.required, dateTimeValidator()]]
  })

  protected dl: DeployLog = {
    name: '',
    description: '',
    releaseDate: new Date()
  }


  ngOnInit(): void {
    this.deployLogService.loadDeploys()
      .pipe(
        map(deploys => {
          return deploys.map(deploy => {
            return {
              ...deploy,
              releaseDate: new Date(deploy.releaseDate)
            };
          });
        })
      )
      .subscribe({
        next: (parsedDeploys) => {
          this.deployLogs = parsedDeploys;
          // console.log(this.deployLogs)
        },
        error: (err) => {
          console.error('Error loading data:', err);
        }
      });
  }

  toggleModal(): void {
    this.isModalHidden = !this.isModalHidden;
    this.form.reset();
  }

  handleSubmit() {
    if (this.form.valid) {
      this.dl = {
        name: this.form.controls.name.value!,
        description: this.form.controls.description.value!,
        releaseDate: this.form.controls.releaseDate.value!
      }
      console.log(this.dl)

      this.deployLogService.saveDeploy(this.dl).subscribe({
        next: (deploy) => {
          this.ngOnInit()
          this.form.reset()
          // console.log(deploy)
        }, error: (error) => {
          console.error(error)
        }
      })
      this.toggleModal();
    } else {
      this.form.markAllAsTouched();
    }
  }

  delete(id: string) {
    this.deployLogService.deleteDeploy(id).subscribe({
      next: (deploy) => {
        this.ngOnInit()
      }, error: (error) => {
        console.error(error);
      }
    }

    )
  }

  loadById(id: string) {
    this.deployLogService.loadDeployById(id).subscribe({
      next: (deploy) => {
        this.toggleModal()
        this.form.controls.name.setValue(deploy.name);
        this.form.controls.description.setValue(deploy.description);
        // this.form.controls.releaseDate.setValue(deploy.releaseDate.getDate);
      }, error: (error) => {
        console.error(error);
      }
    }

    )
  }

}
