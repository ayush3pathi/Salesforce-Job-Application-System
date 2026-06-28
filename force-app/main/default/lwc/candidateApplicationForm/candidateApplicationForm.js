import { LightningElement, wire } from 'lwc';
import submitApplication from '@salesforce/apex/CandidateApplicationController.submitApplication';
import getJobOpenings from '@salesforce/apex/CandidateApplicationController.getJobOpenings';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CandidateApplicationForm extends LightningElement {

    firstName = '';
    lastName = '';
    email = '';
    phone = '';
    skills = '';
    experience = '';

    selectedJobOpeningId = '';

    jobOptions = [];

    showSuccess = false;

    @wire(getJobOpenings)
    wiredJobs({ data, error }) {

        if (data) {

            this.jobOptions = data.map(job => ({
                label: job.Name,
                value: job.Id
            }));

        } else if (error) {

            console.error(error);
        }
    }

    handleFirstName(event) {
        this.firstName = event.target.value;
    }

    handleLastName(event) {
        this.lastName = event.target.value;
    }

    handleEmail(event) {
        this.email = event.target.value;
    }

    handlePhone(event) {
        this.phone = event.target.value;
    }

    handleSkills(event) {
        this.skills = event.target.value;
    }

    handleExperience(event) {
        this.experience = event.target.value;
    }

    handleJobChange(event) {
        this.selectedJobOpeningId = event.detail.value;
    }

    submitApplication() {

        if (
            !this.firstName ||
            !this.lastName ||
            !this.email ||
            !this.phone ||
            !this.selectedJobOpeningId
        ) {

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Missing Information',
                    message: 'Please fill all required fields.',
                    variant: 'error'
                })
            );

            return;
        }

        submitApplication({

            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            phone: this.phone,
            skills: this.skills,
            experience: this.experience
                ? Number(this.experience)
                : null,
            jobOpeningId: this.selectedJobOpeningId

        })

        .then(() => {

            this.showSuccess = true;

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Application Submitted Successfully',
                    variant: 'success'
                })
            );
        })

        .catch(error => {

            let message = 'Unknown Error';

            if (error.body && error.body.message) {
                message = error.body.message;
            }

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: message,
                    variant: 'error'
                })
            );

            console.error(error);
        });
    }
}