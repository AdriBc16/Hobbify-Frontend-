// Run only against disposable local services: this suite creates accounts and publications.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, request } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
assert.equal(process.env.E2E_ALLOW_WRITES, '1', 'Set E2E_ALLOW_WRITES=1 for a disposable database.');
const base = process.env.E2E_BASE_URL || 'http://localhost:5177';
const api = process.env.E2E_API_URL || 'http://localhost:8087/api/v1';
const evidence = process.env.E2E_OUTPUT_DIR || '/private/tmp/hobbify-hu12-e2e';
const suffix = Date.now();
const password = 'Segura123!';
let completed = 0;

(async () => {
  fs.mkdirSync(evidence, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.E2E_BROWSER_CHANNEL ? { channel: process.env.E2E_BROWSER_CHANNEL } : {}) });
  const owner = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const guest = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const user = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const company = await owner.newPage();
  const visitor = await guest.newPage();
  const person = await user.newPage();
  const errors = [];
  for (const p of [company, visitor, person]) { p.setDefaultTimeout(10000); p.on('pageerror', (e) => errors.push(e.message)); }
  async function step(name, fn) { await fn(); completed++; console.log(`PASS ${name}`); }
  async function register(page, tipo, email) {
    await page.goto(`${base}/registro`);
    if (tipo === 'EMPRESA') await page.getByRole('button', { name: 'Publicar eventos', exact: true }).click();
    await page.getByLabel('Nombre', { exact: true }).fill(tipo === 'EMPRESA' ? 'Organizadora' : 'Participante');
    await page.getByLabel('Apellido (opcional)', { exact: true }).fill('Prueba');
    await page.getByLabel('Correo electrónico', { exact: true }).fill(email);
    await page.getByLabel('Contraseña', { exact: true }).fill(password);
    await page.getByLabel('Confirmar contraseña', { exact: true }).fill(password);
    if (tipo === 'EMPRESA') await page.getByLabel('Nombre comercial', { exact: true }).fill(`Empresa HU ${suffix}`);
    await page.getByRole('button', { name: 'Crear cuenta', exact: true }).click();
    await page.waitForURL(tipo === 'EMPRESA' ? `${base}/empresa` : `${base}/`);
  }
  let companyId, openPlace, closedPlace, noRegistration, workshop, talk, draft;
  try {
    await step('HU-01/03: inicio público y catálogo vacío por los tres tipos', async () => {
      await visitor.goto(base);
      await visitor.getByRole('heading', { name: '¿Qué quieres descubrir?' }).waitFor();
      for (const [name, type] of [['Talleres','taller'],['Lugares de reunión','lugar'],['Charlas','charla']]) {
        await visitor.goto(base);
        await visitor.getByRole('link', { name, exact: true }).click();
        await visitor.waitForURL(new RegExp(`tipo=${type}`));
        await visitor.getByText('No encontramos planes con esos filtros.', { exact: false }).waitFor();
        assert(!visitor.url().includes('/login'));
      }
    });
    await step('HU-02/11: registro de empresa, panel y accesos privados', async () => {
      await register(company, 'EMPRESA', `empresa-${suffix}@example.test`);
      await company.getByRole('heading', { name: 'Panel de empresa' }).waitFor();
      await company.getByRole('link', { name: 'Publicar evento', exact: false }).first().waitFor();
      await company.getByRole('link', { name: 'Mis eventos', exact: false }).waitFor();
      await company.getByRole('link', { name: 'Editar página', exact: false }).waitFor();
      companyId = (await (await owner.request.get(`${api}/auth/me`)).json()).id;
    });
    await step('HU-12: guardar perfil y todos los contactos públicos', async () => {
      await company.goto(`${base}/empresa/pagina`);
      await company.getByLabel('Descripción', { exact: true }).fill('Organizamos encuentros creativos HU.');
      await company.getByRole('button', { name: 'Guardar presentación', exact: true }).click();
      await company.getByText('Presentación actualizada.', { exact: true }).waitFor();
      for (const [label,value] of [['Correo público','contacto@example.test'],['Teléfono público','70012345'],['WhatsApp','70054321'],['Sitio web','https://example.com'],['Instagram','https://instagram.com/hobbify'],['Facebook','https://facebook.com/hobbify']]) await company.getByLabel(label,{exact:true}).fill(value);
      await company.getByRole('button', { name: 'Guardar contacto', exact: true }).click();
      await company.getByText('Datos de contacto guardados.', { exact: true }).waitFor();
      await visitor.goto(`${base}/organizadores/${companyId}`);
      await visitor.getByRole('heading', { name: `Empresa HU ${suffix}`, exact: true }).waitFor();
      await visitor.getByRole('link', { name: 'Instagram', exact: true }).waitFor();
      await visitor.getByRole('link', { name: 'Facebook', exact: true }).waitFor();
      await visitor.getByText('Este organizador aún no tiene planes publicados.', {exact:true}).waitFor();
    });
    async function createFromForm(type, title, state = 'publicada', registration = 'abierta', modality = 'presencial') {
      await company.goto(`${base}/empresa/eventos/nuevo`);
      await company.getByLabel('Formato', { exact: true }).selectOption(type);
      await company.getByLabel('Título', { exact: true }).fill(title);
      await company.getByLabel('Descripción', { exact: true }).fill('Un encuentro para aprender acuarelas con nuestra comunidad.');
      await company.getByLabel('Estado', { exact: true }).selectOption(state);
      await company.getByLabel('Inscripción', { exact: true }).selectOption(registration);
      if (type === 'lugar') {
        await company.getByLabel('Ciudad', { exact: true }).fill('Santa Cruz');
        await company.getByLabel('Dirección', { exact: true }).fill('Calle de las Artes 12');
        await company.getByLabel('Horario (opcional)', { exact: true }).fill('Lunes a viernes, 10:00 a 18:00');
      } else {
        await company.getByLabel('Inicio', { exact: true }).fill('2027-01-20T10:00');
        await company.getByLabel('Fin (opcional)', { exact: true }).fill('2027-01-20T12:00');
        await company.getByLabel('Modalidad', { exact: true }).selectOption(modality);
        if (modality !== 'virtual') await company.getByLabel('Ubicación', { exact: true }).fill('Sala creativa');
        if (modality !== 'presencial') await company.getByLabel('Enlace en línea', { exact: true }).fill('https://example.com/sala');
        if (type === 'taller') await company.getByLabel('Nivel (opcional)', {exact:true}).fill('Principiante');
        if (type === 'charla') await company.getByLabel('Ponente (opcional)', {exact:true}).fill('Ana Artista');
      }
      await company.getByRole('button', { name: /^arte$/i }).click();
      await company.getByRole('button', { name: /^comunidad$/i }).click();
      const response = company.waitForResponse((r) => r.url() === `${api}/publicaciones` && r.request().method() === 'POST');
      await company.getByRole('button', { name: 'Publicar', exact: true }).click();
      const result = await response;
      assert.equal(result.status(),201,await result.text());
      const record = await result.json();
      await company.waitForURL(`${base}/empresa/eventos`);
      return record.id;
    }
    await step('HU-13/14: crear lugar abierto con varias etiquetas desde el formulario', async () => {
      openPlace = await createFromForm('lugar',`Lugar abierto HU ${suffix}`);
      const detail = await (await guest.request.get(`${api}/publicaciones/${openPlace}`)).json();
      assert.equal(detail.inscripcion,'abierta');assert.equal(detail.categorias.length,2);
    });
    await step('HU-13: crear taller presencial y charla virtual', async () => {
      workshop = await createFromForm('taller',`Taller HU ${suffix}`);
      talk = await createFromForm('charla',`Charla HU ${suffix}`,'publicada','abierta','virtual');
      closedPlace = await createFromForm('lugar',`Lugar cerrado HU ${suffix}`,'publicada','cerrada');
      noRegistration = await createFromForm('lugar',`Lugar sin registro HU ${suffix}`,'publicada','no_aplica');
    });
    await step('HU-13: validar fin posterior al inicio', async () => {
      await company.goto(`${base}/empresa/eventos/nuevo`);
      await company.getByLabel('Título',{exact:true}).fill('Fechas inválidas');
      await company.getByLabel('Descripción',{exact:true}).fill('Descripción');
      await company.getByLabel('Inicio',{exact:true}).fill('2027-01-20T12:00');
      await company.getByLabel('Fin (opcional)',{exact:true}).fill('2027-01-20T10:00');
      await company.getByLabel('Ubicación',{exact:true}).fill('Sala');
      await company.getByRole('button',{name:'Publicar',exact:true}).click();
      await company.getByRole('alert').filter({hasText:'El fin debe ser posterior al inicio.'}).waitFor();
    });
    await step('HU-02/15: borrador privado y listado con fecha de publicación e inscripciones', async () => {
      draft = await createFromForm('lugar',`Borrador HU ${suffix}`,'borrador');
      const row = company.getByRole('row').filter({hasText:`Borrador HU ${suffix}`});
      await row.getByText('Sin publicar',{exact:true}).waitFor();
      await row.getByText('Abiertas',{exact:true}).waitFor();
      await row.getByRole('link',{name:'Ver ficha',exact:false}).click();
      await company.getByText('Vista privada: borrador.',{exact:false}).waitFor();
      assert.equal((await guest.request.get(`${api}/publicaciones/${draft}`)).status(),404);
      await visitor.goto(`${base}/planes/${draft}`);
      await visitor.getByText('Publicación no encontrada',{exact:true}).waitFor();
      await company.goto(`${base}/empresa/eventos`);
      await company.getByRole('row').filter({hasText:`Taller HU ${suffix}`}).getByText('Publicado:',{exact:false}).waitFor();
    });
    await step('HU-03/05: catálogo por tipo, texto, varias etiquetas y limpieza', async () => {
      await visitor.goto(`${base}/descubrir?tipo=taller`);
      await visitor.getByRole('link',{name:`Taller HU ${suffix}`,exact:true}).waitFor();
      await visitor.getByRole('button',{name:/^arte$/i}).click();
      await visitor.getByRole('button',{name:/^comunidad$/i}).click();
      const initialSearch=visitor.getByRole('textbox',{name:'Buscar planes',exact:true});
      await initialSearch.fill('acuarelas');await initialSearch.press('Enter');
      await visitor.getByRole('link',{name:`Taller HU ${suffix}`,exact:true}).waitFor();
      const uri=new URL(visitor.url());assert.equal(uri.searchParams.get('tipo'),'taller');assert.equal(uri.searchParams.getAll('etiquetas').length,2);
      const search=visitor.getByRole('textbox',{name:'Buscar planes',exact:true});
      await search.fill('zzzzsincoincidencias');await search.press('Enter');
      await visitor.getByText('No encontramos planes con esos filtros.',{exact:false}).waitFor();
      await visitor.getByRole('button',{name:'Limpiar filtros',exact:true}).click();
      await visitor.getByRole('link',{name:`Lugar abierto HU ${suffix}`,exact:true}).waitFor();
      assert.equal(new URL(visitor.url()).search,'');
    });
    await step('HU-04/14: ficha pública con datos, horario, todas las etiquetas y perfil', async () => {
      await visitor.goto(`${base}/planes/${openPlace}`);
      await visitor.getByRole('heading',{name:`Lugar abierto HU ${suffix}`,exact:true}).waitFor();
      await visitor.getByLabel('Tipo y etiquetas').getByText(/^arte$/i).waitFor();
      await visitor.getByLabel('Tipo y etiquetas').getByText(/^comunidad$/i).waitFor();
      await visitor.getByText('Inscripciones abiertas',{exact:true}).waitFor();
      await visitor.getByText('Lunes a viernes, 10:00 a 18:00',{exact:false}).first().waitFor();
      await visitor.getByRole('link',{name:`Empresa HU ${suffix}`,exact:false}).click();
      await visitor.getByRole('link',{name:`Lugar abierto HU ${suffix}`,exact:true}).waitFor();
      assert.equal(await visitor.getByRole('link',{name:`Borrador HU ${suffix}`,exact:true}).count(),0);
      await visitor.screenshot({path:path.join(evidence,'perfil-publico.png'),fullPage:true});
    });
    await step('HU-02: registro personal, restricciones del rol y sesión recuperada', async () => {
      await register(person,'USUARIO',`persona-${suffix}@example.test`);
      await person.goto(`${base}/empresa`);await person.waitForURL(`${base}/`);
      await person.reload();await person.getByRole('button',{name:'Salir',exact:true}).waitFor();
      assert.equal((await user.request.get(`${api}/publicaciones/mias`)).status(),403);
    });
    await step('HU-07: inscripción gratuita en lugar y estado único tras recarga', async () => {
      await person.goto(`${base}/planes/${openPlace}`);
      await person.getByRole('button',{name:'Inscribirme gratis',exact:true}).click();
      await person.waitForURL(`${base}/mis-entradas`);
      await person.getByRole('heading',{name:`Lugar abierto HU ${suffix}`,exact:true}).waitFor();
      await person.goto(`${base}/planes/${openPlace}`);
      await person.getByRole('link',{name:'Inscripción: confirmada',exact:false}).waitFor();
      await person.reload();await person.getByRole('link',{name:'Inscripción: confirmada',exact:false}).waitFor();
      const rows=await (await user.request.get(`${api}/inscripciones/mias`)).json();assert.equal(rows.filter(x=>x.idPublicacion===openPlace).length,1);
      await person.screenshot({path:path.join(evidence,'inscripcion-lugar.png'),fullPage:true});
    });
    await step('HU-04/07: registro cerrado y no aplicable deshabilitados', async () => {
      await person.goto(`${base}/planes/${closedPlace}`);
      assert.equal(await person.getByRole('button',{name:'Inscripciones cerradas',exact:true}).isDisabled(),true);
      await person.goto(`${base}/planes/${noRegistration}`);
      await person.getByText('No admite inscripciones',{exact:true}).waitFor();
      assert.equal(await person.getByRole('button',{name:'Inscribirme gratis',exact:true}).count(),0);
    });
    await step('HU-17: inscritos con datos completos, estado vacío y permisos', async () => {
      await company.goto(`${base}/empresa/eventos`);
      await company.getByRole('row').filter({hasText:`Lugar abierto HU ${suffix}`}).getByRole('link',{name:'Ver inscritos',exact:true}).click();
      const row=company.getByRole('row').filter({hasText:`persona-${suffix}@example.test`});
      await row.getByText('Participante Prueba',{exact:true}).waitFor();await row.getByText('Confirmada',{exact:true}).waitFor();assert(await row.locator('time').getAttribute('datetime'));
      await company.screenshot({path:path.join(evidence,'inscritos.png'),fullPage:true});
      await company.goto(`${base}/empresa/eventos/${closedPlace}/inscritos`);await company.getByText('Todavía no hay inscripciones en este plan.',{exact:true}).waitFor();
      assert.equal((await user.request.get(`${api}/empresas/me/publicaciones/${openPlace}/inscritos`)).status(),403);
      const stranger=await request.newContext();
      let csrf=await (await stranger.get(`${api}/auth/csrf`)).json();
      await stranger.post(`${api}/auth/registro`,{data:{nombre:'Otra',correo:`otra-${suffix}@example.test`,contrasena:password,tipo:'EMPRESA',nombreComercial:'Otra empresa'},headers:{[csrf.headerName]:csrf.token}});
      csrf=await (await stranger.get(`${api}/auth/csrf`)).json();
      await stranger.post(`${api}/auth/login`,{data:{correo:`otra-${suffix}@example.test`,contrasena:password},headers:{[csrf.headerName]:csrf.token}});
      assert.equal((await stranger.get(`${api}/empresas/me/publicaciones/${openPlace}/inscritos`)).status(),404);await stranger.dispose();
    });
    await step('HU-02: logout real y retorno al plan al iniciar sesión como visitante', async () => {
      await person.getByRole('button',{name:'Salir',exact:true}).click();await person.waitForURL(`${base}/login`);
      assert.equal((await user.request.get(`${api}/auth/me`)).status(),401);
      await person.goto(`${base}/planes/${workshop}`);
      await person.getByRole('button',{name:'Inicia sesión para inscribirte',exact:true}).click();
      await person.getByLabel('Correo electrónico',{exact:true}).fill(`persona-${suffix}@example.test`);
      await person.getByLabel('Contraseña',{exact:true}).fill(password);
      await person.getByRole('button',{name:'Iniciar sesión',exact:true}).click();
      await person.waitForURL(`${base}/planes/${workshop}`);
      await person.getByRole('button',{name:'Inscribirme gratis',exact:true}).waitFor();
    });
    await step('HU-01/03: navegación pública móvil sin desbordamiento', async () => {
      await visitor.setViewportSize({width:390,height:844});await visitor.goto(base);
      await visitor.getByRole('heading',{name:'¿Qué quieres descubrir?'}).waitFor();
      const overflow=await visitor.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);assert.equal(overflow,false);
      await visitor.screenshot({path:path.join(evidence,'inicio-movil.png'),fullPage:true});
      await person.setViewportSize({width:390,height:844});
      await person.getByRole('button',{name:'Salir',exact:true}).waitFor({state:'visible'});
    });
    assert.deepEqual(errors,[],'No browser runtime errors');
    console.log(`SUCCESS: ${completed} acceptance journeys, no browser runtime errors.`);
  } catch (e) {
    await company.screenshot({path:path.join(evidence,'failure-company.png'),fullPage:true}).catch(()=>{});
    await visitor.screenshot({path:path.join(evidence,'failure-visitor.png'),fullPage:true}).catch(()=>{});
    await person.screenshot({path:path.join(evidence,'failure-person.png'),fullPage:true}).catch(()=>{});
    throw e;
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
