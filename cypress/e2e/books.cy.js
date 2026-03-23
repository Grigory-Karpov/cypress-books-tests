describe('Books App Tests', () => {
  beforeEach(() => {
    // Cypress автоматически использует baseUrl, поэтому просто '/'
    cy.visit('/');
  });

  // Тест на отображение страницы (из задания 1.8)
  it('Should successfully open the main page', () => {
    cy.contains('Books list').should('be.visible');
    cy.contains('Log in').should('be.visible');
  });

  // Тест на успешный логин (из лекции)
  it('Should successfully login', () => {
    cy.login('bropet@mail.ru', '123');
    cy.contains('Добро пожаловать bropet@mail.ru').should('be.visible');
  });

  // Тест 1: Добавление книги в избранное
  it('Should add a book to favorites', () => {
    cy.login('bropet@mail.ru', '123');
    // Добавляем новую книгу
    cy.contains('Add new').click();
    cy.get('#title').type('Гарри Поттер');
    cy.get('#description').type('Книга о волшебнике');
    cy.get('#authors').type('Джоан Роулинг');
    // Ставим галочку "Добавить в избранное" сразу при создании
    cy.get('#favorite').click();
    cy.contains('Submit').click();
    
    // Проверяем, что книга в избранном
    cy.contains('Favorites').click();
    cy.contains('Гарри Поттер').should('be.visible');
  });

  // Тест 2: Удаление книги из избранного
  it('Should delete a book from favorites', () => {
    cy.login('bropet@mail.ru', '123');
    cy.contains('Favorites').click();
    cy.contains('Гарри Поттер')
      .parent()
      .parent()
      .contains('Delete from favorite')
      .click();
    cy.contains('Please add some book to favorit on home page!').should('be.visible');
  });

  // Тест 3: Добавление в избранное с главной страницы (уже созданной книги)
  it('Should add existing book to favorites from main page', () => {
    cy.login('bropet@mail.ru', '123');
    cy.contains('Add new').click();
    cy.get('#title').type('Властелин Колец');
    cy.get('#description').type('Фэнтези');
    cy.get('#authors').type('Джон Толкин');
    // Не ставим галочку избранного, просто сохраняем
    cy.contains('Submit').click();

    // Добавляем в избранное с главной страницы
    cy.contains('Властелин Колец')
      .parent()
      .parent()
      .contains('Add to favorite')
      .click();
      
    // Проверяем
    cy.contains('Favorites').click();
    cy.contains('Властелин Колец').should('be.visible');
  });
});