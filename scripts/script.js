const asideResult = document.querySelector('#result')
const asidePreResult = document.querySelector('#pre-result')

const typeSearch = document.querySelector('#typeSearch');
const btnRepo = document.querySelector('#btnRepo');
const btnUser = document.querySelector('#btnUser');

const errorReturn = document.querySelector('#erroret')

const spanFoto = document.querySelector('img#foto-perfil')
const spanName = document.querySelector('h2#name')
const spanBio = document.querySelector('p#bio')
const spanFow = document.querySelector('li#seguidores')
const spanRepoP = document.querySelector('li#repos-publi')

const inputUserBrute = document.querySelector('#userSearch')
const inputRepoBrute = document.querySelector('#repoSearch')

const sectionUser = document.querySelector('#sectionUser')
const sectionRepo = document.querySelector('#sectionRepo')

window.addEventListener('load', () => {
    inputUserBrute.value = ''
    inputRepoBrute.value = ''
    asideResult.style.display = 'none'
    asidePreResult.style.display = 'block'
})

// Reage quando o select muda
typeSearch.addEventListener('change', () => {
  const type = typeSearch.value;

    if (type === 'repo') {
        sectionRepo.style.display = 'block';
        sectionUser.style.display = 'none';
    } else if (type == 'user'){
        sectionUser.style.display = 'block';
        sectionRepo.style.display = 'none';
    }
});

async function searchUser(){
    try{
        const inputUser = inputUserBrute.value
        const usuario = await fetch(`https://api.github.com/users/${inputUser}`)
        const user = await usuario.json()
        console.log(user)
        if(user.message === 'Not Found'){
            console.log('[ERROR] Usuário não enconttrado')
            sectionUser.classList.add('erro')
            errorReturn.style.display = 'block'
            errorReturn.innerText = `[ERRO] Usuário não encontrado`
        } else{
            errorReturn.style.display = 'none'
            sectionUser.classList.remove('erro')
            const retUser = {
                foto_perfil: user.avatar_url,
                name: user.name,
                bio: user.bio,
                followers: user.followers,
                repos: user.public_repos
                
            }
            spanFoto.src = retUser.foto_perfil
            spanName.innerText = retUser.name
            spanBio.innerText = retUser.bio || 'Sem biografia'
            spanFow.innerText = `Seguidores: ${retUser.followers}`
            spanRepoP.innerText = `Repositórios públicos: ${retUser.repos}`

            asideResult.style.display = 'block'
            asidePreResult.style.display = 'none'
        }
    }catch(error){
        console.log(`[Error]: ${error}`)
    }


}


