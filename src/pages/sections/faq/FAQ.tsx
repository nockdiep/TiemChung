import { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import styles from './FAQ.module.css'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  const faqs: FAQItem[] = [
    {
      question: 'Tuổi nào là phù hợp để bắt đầu tiêm chủng?',
      answer: 'Trẻ sơ sinh có thể bắt đầu tiêm từ lúc mới sinh. Những loại vắcxin đầu tiên thường được tiêm khi trẻ 0-2 tháng tuổi. Tuy nhiên, tuổi tiêm chủng có thể khác nhau tùy thuộc vào loại vắcxin cụ thể. Hãy tư vấn với bác sĩ để biết lịch tiêm chủng tối ưu cho con bạn.'
    },
    {
      question: 'Tiêm chủng có an toàn không?',
      answer: 'Vâng, tiêm chủng rất an toàn. Tất cả các vắcxin đều trải qua các bài kiểm tra an toàn và hiệu quả nghiêm ngặt trước khi được phê duyệt. Chúng tôi sử dụng vắcxin chính hãng từ các nhà sản xuất uy tín trên thế giới. Phản ứng phụ nặng rất hiếm gặp.'
    },
    {
      question: 'Phí tiêm chủng bao gồm những gì?',
      answer: 'Phí tiêm chủng bao gồm: vắcxin chính hãng, tư vấn với bác sĩ trước và sau tiêm, khám sơ bộ, thực hiện tiêm theo đúng quy trình y tế, và hướng dẫn chăm sóc sau tiêm. Không có chi phí ẩn nào.'
    },
    {
      question: 'Nên tiêm nên hay chẻ lịch tiêm?',
      answer: 'Chúng tôi tuân theo lịch tiêm được khuyến cáo bởi Bộ Y tế và WHO. Tuy nhiên, nếu có lý do chính đáng, bác sĩ của chúng tôi có thể điều chỉnh lịch tiêm phù hợp với tình hình cụ thể của bạn.'
    },
    {
      question: 'Có thể tiêm sau khi bị bệnh không?',
      answer: 'Phụ thuộc vào loại bệnh và mức độ nghiêm trọng. Thông thường, nên chờ ít nhất 1-2 tuần sau khi hết bệnh mới tiêm. Hãy tư vấn với bác sĩ của chúng tôi để được hướng dẫn chi tiết.'
    },
    {
      question: 'Có cần tái tiêm không?',
      answer: 'Có, nhiều loại vắcxin cần tái tiêm để duy trì miễn dịch. Lịch tái tiêm phụ thuộc vào loại vắcxin. Bác sĩ của chúng tôi sẽ hướng dẫn bạn khi nào cần tái tiêm và loại vắcxin nào cần tiêm.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.sectionTitle}>
          <h2>Câu Hỏi Thường Gặp</h2>
          <p>Tìm câu trả lời cho những câu hỏi phổ biến về tiêm chủng</p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${expandedIndex === index ? styles.expanded : ''}`}
            >
              <button
                className={styles.question}
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <FaChevronDown className={styles.icon} />
              </button>
              <div className={styles.answer}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
