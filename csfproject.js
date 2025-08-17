            let form = document.getElementById('commentForm');
            let textInput = document.getElementById('Username');
            let message = document.getElementById('errorMessage');
            form.addEventListener("submit", function(event){
                let text = textInput.value;
                let textRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if(textRegex.test(text))
            {
                event.preventDefault();
                message.textContent = "Please input Name";
            }
            });

            