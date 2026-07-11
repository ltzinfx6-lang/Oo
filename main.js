
        let videoAtual = 0;
        const totalVideos = 4;
        let intervaloLoading = null;

        function abrirModal() {
            document.getElementById('modal').classList.add('show');
        }

        function fecharModal() {
            document.getElementById('modal').classList.remove('show');
        }

        // Função responsável por gerenciar a barra de progresso de 20 segundos
        function dispararCarregamento() {
            let progress = 0;
            const bar = document.getElementById('progress-bar');
            const number = document.getElementById('progress-number');
            
            bar.style.width = '0%';
            number.innerText = '0%';

            if (intervaloLoading) clearInterval(intervaloLoading);
            
            intervaloLoading = setInterval(() => {
                progress += 1;
                bar.style.width = progress + '%';
                number.innerText = progress + '%';

                if (progress >= 100) {
                    clearInterval(intervaloLoading);
                    setTimeout(mostrarTela3, 500); 
                }
            }, 200); 
        }

        // Transição Inicial Tela 1 -> Tela 2
        function iniciarBypass() {
            fecharModal();
            document.getElementById('tela1').classList.remove('active');
            document.getElementById('tela2').classList.add('active');
            dispararCarregamento();
        }

        // Transição para a Tela 3
        function mostrarTela3() {
            document.getElementById('tela2').classList.remove('active');
            document.getElementById('tela3').classList.add('active');
            videoAtual = 0; 
            atualizarSlider();
        }

        // Atualiza os vídeos e as barrinhas superiores do slider (Vídeos começam pausados)
        function atualizarSlider() {
            for (let i = 0; i < totalVideos; i++) {
                const vid = document.getElementById(`slide-vid-${i}`);
                const bar = document.getElementById(`bar-${i}`);
                
                if (i === videoAtual) {
                    vid.classList.add('active');
                    bar.classList.add('active');
                    vid.currentTime = 0; // Volta o vídeo pro começo
                    // REMOVIDO: vid.play(); --> O usuário precisa clicar no play
                } else {
                    vid.classList.remove('active');
                    bar.classList.remove('active');
                    vid.pause();
                }
            }
        }

        // Lógica do Botão Próximo
        function videoProximo() {
            if (videoAtual < totalVideos - 1) {
                videoAtual++;
                atualizarSlider();
            } else {
                mostrarTela4();
            }
        }

        // Lógica do Botão Anterior
        function videoAnterior() {
            if (videoAtual > 0) {
                videoAtual--;
                atualizarSlider();
            } else {
                document.getElementById(`slide-vid-${videoAtual}`).pause();
                
                document.getElementById('tela3').classList.remove('active');
                document.getElementById('tela2').classList.add('active');
                
                dispararCarregamento();
            }
        }

        // Transição da Tela 3 -> Tela 4
        function mostrarTela4() {
            document.getElementById(`slide-vid-${videoAtual}`).pause();
            document.getElementById('tela3').classList.remove('active');
            document.getElementById('tela4').classList.add('active');
            
            const videoBg = document.getElementById('video-bg');
            videoBg.currentTime = 0;
            videoBg.play().catch(e => console.log("Autoplay bloqueado"));
        }

        // Botão Reiniciar da Tela 4
        function reiniciar() {
            document.getElementById('video-bg').pause();
            if (intervaloLoading) clearInterval(intervaloLoading);
            
            for (let i = 0; i < totalVideos; i++) {
                document.getElementById(`slide-vid-${i}`).pause();
            }

            document.getElementById('progress-bar').style.width = '0%';
            document.getElementById('progress-number').innerText = '0%';

            document.getElementById('tela4').classList.remove('active');
            document.getElementById('tela1').classList.add('active');
        }
    