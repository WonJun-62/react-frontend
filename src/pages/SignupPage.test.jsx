
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { vi, describe, it, expect } from 'vitest';
import SignupPage from './SignupPage';

// 회원가입 API 호출을 가짜 함수로 대체
vi.mock('../api/auth', () => ({
  signup: vi.fn(),
}));

describe('SignupPage', () => {
  it('비밀번호와 비밀번호 확인이 다르면 오류 메시지를 표시한다', () => {
    // 회원가입 화면 렌더링
    render(
      <MemoryRouter>
        <SignupPage />
      </MemoryRouter>
    );

    // 이메일 입력
    fireEvent.change(screen.getByLabelText('이메일'), {
      target: { value: 'test@example.com' },
    });

    // 비밀번호 입력
    fireEvent.change(screen.getByLabelText('비밀번호'), {
      target: { value: 'password123' },
    });

    // 비밀번호 확인 입력 (서로 다르게 입력)
    fireEvent.change(screen.getByLabelText('비밀번호 확인'), {
      target: { value: 'password456' },
    });

    // 가입하기 버튼 클릭
    fireEvent.click(screen.getByRole('button', { name: '가입하기' }));

    // 오류 메시지가 화면에 표시되는지 확인
    expect(
      screen.getByText('비밀번호 확인이 일치하지 않습니다.')
    ).toBeInTheDocument();
  });
});
