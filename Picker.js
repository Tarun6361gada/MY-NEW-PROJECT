// Movie Picker Form Handler
class MoviePicker {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 6;
        this.answers = {};
        this.form = document.getElementById('picker-form');
        this.init();
    }

    init() {
        this.attachEventListeners();
        this.updateProgress();
    }

    attachEventListeners() {
        // Checkboxes (single selection per step)
        document.querySelectorAll('.option-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (checkbox.checked) {
                    // Uncheck other checkboxes in same step
                    const currentStepEl = checkbox.closest('.step');
                    currentStepEl.querySelectorAll('.option-checkbox').forEach(other => {
                        if (other !== checkbox) {
                            other.checked = false;
                            other.closest('.checkbox-option').classList.remove('checked');
                        }
                    });
                }
                this.updateCheckboxState(checkbox);
            });
        });

        // Next buttons
        document.querySelectorAll('.next-button').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextStep();
            });
        });

        // Previous buttons
        document.querySelectorAll('.prev-button').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.prevStep();
            });
        });
    }

    updateCheckboxState(checkbox) {
        const label = checkbox.closest('.checkbox-option');
        if (checkbox.checked) {
            label.classList.add('checked');
            this.answers[`step${this.currentStep}`] = checkbox.value;
        } else {
            label.classList.remove('checked');
            delete this.answers[`step${this.currentStep}`];
        }
    }

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateDisplay();
            this.updateProgress();
        } else if (this.currentStep === this.totalSteps) {
            this.submitForm();
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateDisplay();
            this.updateProgress();
        }
    }

    updateDisplay() {
        // Hide all steps
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
        });

        // Show current step
        const activeStep = document.querySelector(`[data-step="${this.currentStep}"]`);
        if (activeStep) {
            activeStep.classList.add('active');
        }
    }

    updateProgress() {
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.querySelector('.progress-text');
        const percentage = (this.currentStep / this.totalSteps) * 100;

        progressBar.style.width = percentage + '%';
        progressText.textContent = `Question ${this.currentStep} of ${this.totalSteps}`;
    }

    submitForm() {
        console.log('📋 Form submitted with raw answers:', this.answers);
        
        // Map step answers to question answers
        const userAnswers = {
            mood: this.answers.step1 || "Action/Adventure",
            year: this.mapYear(this.answers.step2),
            duration: this.mapDuration(this.answers.step3),
            intensity: this.mapIntensity(this.answers.step4),
            rating: this.mapRating(this.answers.step5),
            occasion: this.answers.step6 || "Solo"
        };

        console.log('✅ Mapped user answers:', userAnswers);
        
        // Save to localStorage
        localStorage.setItem('userAnswers', JSON.stringify(userAnswers));
        console.log('💾 Answers saved to localStorage');

        // Redirect to results page
        console.log('🔄 Redirecting to Results.html');
        window.location.href = 'Results.html';
    }

    mapYear(answer) {
        const yearMap = {
            "Recent": "5years",
            "10Years": "10years",
            "25Years": "25years",
            "Any": "Anytime"
        };
        return yearMap[answer] || "Anytime";
    }

    mapDuration(answer) {
        const durationMap = {
            "Short": "Short",
            "Medium": "Medium",
            "Long": "Long",
            "Epic": "Epic"
        };
        return durationMap[answer] || "Medium";
    }

    mapIntensity(answer) {
        const intensityMap = {
            "Light": "Light",
            "Moderate": "Moderate",
            "Intense": "Intense",
            "Extreme": "Extreme"
        };
        return intensityMap[answer] || "Moderate";
    }

    mapRating(answer) {
        const ratingMap = {
            "7.0+": "7.0",
            "7.5+": "7.5",
            "8.0+": "8.0",
            "8.5+": "8.5",
            "Any": "0.0"
        };
        return ratingMap[answer] || "7.0";
    }
}

// Initialize picker when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MoviePicker();
});
